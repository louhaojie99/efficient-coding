#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { parseArgs } from "node:util"

const usage = `Usage: node viewport-audit.mjs --url http://localhost:5173 [options]

  --viewport WxH[@DPR]      Repeatable CSS viewport (default: narrow, desktop, wide, DPR pair)
  --selector CSS            Repeatable selector to measure (first matching element)
  --expect-visible CSS      Repeatable selector that must be visible in every case
  --browser NAME            chromium (default), firefox, or webkit
  --playwright PATH         Path to a compatible Playwright package when not project-resolvable
  --executable PATH         Explicit compatible browser executable
  --ready-selector CSS      Wait until this element is visible after navigation
  --timeout MS              Navigation and ready timeout, default 15000
  --screenshot-dir DIR      Optional viewport screenshots
  --output FILE             Optional JSON report file
  --tolerance PX            Document overflow and geometry tolerance, default 1
  --help                    Show this help

Exit codes: 0 passed, 1 failed checks, 2 invalid configuration or unavailable tooling.`

const defaults = ["375x812@1", "1024x768@1", "1512x840@1", "1512x840@2", "1920x1080@1"]

const parseViewport = (input) => {
  const match = /^(\d+)x(\d+)(?:@(\d+(?:\.\d+)?))?$/.exec(input)
  if (!match) throw new Error(`Invalid viewport: ${input}`)
  const width = Number(match[1])
  const height = Number(match[2])
  const dpr = Number(match[3] ?? 1)
  if (
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1 ||
    dpr <= 0 ||
    !Number.isFinite(dpr)
  ) {
    throw new Error(`Invalid viewport: ${input}`)
  }
  return { width, height, dpr }
}

const readOptions = () => {
  const { values } = parseArgs({
    options: {
      url: { type: "string" },
      viewport: { type: "string", multiple: true },
      selector: { type: "string", multiple: true },
      "expect-visible": { type: "string", multiple: true },
      browser: { type: "string", default: "chromium" },
      playwright: { type: "string" },
      executable: { type: "string" },
      "ready-selector": { type: "string" },
      timeout: { type: "string", default: "15000" },
      "screenshot-dir": { type: "string" },
      output: { type: "string" },
      tolerance: { type: "string", default: "1" },
      help: { type: "boolean" },
    },
  })
  if (values.help) return null
  if (!values.url) throw new Error("--url is required")
  const url = new URL(values.url)
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("--url must be HTTP or HTTPS")
  if (!["chromium", "firefox", "webkit"].includes(values.browser))
    throw new Error("Unknown browser")
  const timeout = Number(values.timeout)
  const tolerance = Number(values.tolerance)
  if (!Number.isFinite(timeout) || timeout < 1 || !Number.isFinite(tolerance) || tolerance < 0) {
    throw new Error("Timeout must be positive and tolerance nonnegative")
  }
  const viewports = [
    ...new Map(
      (values.viewport ?? defaults)
        .map(parseViewport)
        .map((v) => [`${v.width}x${v.height}@${v.dpr}`, v]),
    ).values(),
  ]
  const required = [...new Set(values["expect-visible"] ?? [])]
  const selectors = [...new Set([...(values.selector ?? []), ...required])]
  return { ...values, url: url.href, timeout, tolerance, viewports, required, selectors }
}

const loadPlaywright = async (packagePath) => {
  const require = createRequire(resolve(process.cwd(), "package.json"))
  if (packagePath) return require(resolve(packagePath))
  for (const name of ["playwright", "@playwright/test"]) {
    let entry
    try {
      entry = require.resolve(name)
    } catch (error) {
      if (error.code === "MODULE_NOT_FOUND") continue
      throw error
    }
    return import(pathToFileURL(entry).href)
  }
  throw new Error(
    "Playwright is unavailable in the current project. Use its existing browser tooling, or provide --playwright PATH.",
  )
}

const getGeometry = (selectors) => {
  const documentElement = document.documentElement
  const round = (value) => Math.round(value * 100) / 100
  const elements = selectors.map((selector) => {
    const element = document.querySelector(selector)
    if (!element) return { selector, visible: false, found: false }
    const style = getComputedStyle(element)
    const rect = element.getBoundingClientRect()
    const visible = element.checkVisibility
      ? element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
        rect.width > 0 &&
        rect.height > 0
      : style.display !== "none" &&
        style.visibility !== "hidden" &&
        rect.width > 0 &&
        rect.height > 0
    return {
      selector,
      found: true,
      visible,
      bounds: {
        x: round(rect.x),
        y: round(rect.y),
        width: round(rect.width),
        height: round(rect.height),
      },
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      style: { position: style.position, overflowX: style.overflowX, overflowY: style.overflowY },
    }
  })
  return {
    viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
    document: {
      clientWidth: documentElement.clientWidth,
      scrollWidth: documentElement.scrollWidth,
      clientHeight: documentElement.clientHeight,
      scrollHeight: documentElement.scrollHeight,
    },
    elements,
  }
}

const auditViewport = async (browser, options, viewport) => {
  const key = `${viewport.width}x${viewport.height}@${viewport.dpr}`
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.dpr,
    reducedMotion: "reduce",
  })
  try {
    const page = await context.newPage()
    const response = await page.goto(options.url, {
      waitUntil: "domcontentloaded",
      timeout: options.timeout,
    })
    if (!response || !response.ok())
      throw new Error(`Navigation returned ${response?.status() ?? "no response"}`)
    if (options["ready-selector"]) {
      await page
        .locator(options["ready-selector"])
        .first()
        .waitFor({ state: "visible", timeout: options.timeout })
    }
    await page.evaluate(async (timeout) => {
      let timer
      try {
        await Promise.race([
          document.fonts?.ready,
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error("Font readiness timed out")), timeout)
          }),
        ])
      } finally {
        clearTimeout(timer)
      }
    }, options.timeout)
    const geometry = await page.evaluate(getGeometry, options.selectors)
    const failures = []
    if (
      geometry.viewport.width !== viewport.width ||
      geometry.viewport.height !== viewport.height ||
      Math.abs(geometry.viewport.dpr - viewport.dpr) > 0.001
    ) {
      failures.push("Browser CSS viewport or DPR differs from the requested case")
    }
    const overflow = geometry.document.scrollWidth - geometry.document.clientWidth
    if (overflow > options.tolerance) failures.push(`Document horizontal overflow: ${overflow}px`)
    for (const selector of options.required) {
      if (!geometry.elements.find((element) => element.selector === selector)?.visible) {
        failures.push(`Expected visible element: ${selector}`)
      }
    }
    if (options["screenshot-dir"]) {
      await mkdir(options["screenshot-dir"], { recursive: true })
      await page.screenshot({
        path: resolve(options["screenshot-dir"], `${options.browser}-${key}.png`),
        timeout: options.timeout,
      })
    }
    return { key, requestedViewport: viewport, ...geometry, failures }
  } catch (error) {
    return { key, requestedViewport: viewport, failures: [error.message] }
  } finally {
    await context.close()
  }
}

const compareDpr = (results, tolerance) => {
  const comparisons = []
  const baselines = new Map()
  for (const result of results) {
    if (!result.viewport) continue
    const { width, height, dpr } = result.requestedViewport
    const size = `${width}x${height}`
    const baseline = baselines.get(size)
    if (!baseline) {
      baselines.set(size, result)
      continue
    }
    const differences = []
    for (const property of ["clientWidth", "scrollWidth", "clientHeight", "scrollHeight"]) {
      if (Math.abs(baseline.document[property] - result.document[property]) > tolerance)
        differences.push(
          `Document ${property} changed from ${baseline.document[property]} to ${result.document[property]}`,
        )
    }
    for (let i = 0; i < result.elements.length; i++) {
      const first = baseline.elements[i]
      const second = result.elements[i]
      if (first.visible !== second.visible || first.found !== second.found) {
        differences.push(`${second.selector}: presence or visibility changed`)
      } else if (first.visible && second.visible) {
        for (const property of ["x", "y", "width", "height"]) {
          if (Math.abs(first.bounds[property] - second.bounds[property]) > tolerance)
            differences.push(
              `${second.selector}: ${property} changed from ${first.bounds[property]} to ${second.bounds[property]}`,
            )
        }
      }
    }
    comparisons.push({
      viewport: size,
      baselineDpr: baseline.requestedViewport.dpr,
      dpr,
      differences,
    })
  }
  return comparisons
}

const main = async () => {
  const options = readOptions()
  if (!options) {
    console.log(usage)
    return
  }
  const playwright = await loadPlaywright(options.playwright)
  const engine = playwright[options.browser] ?? playwright.default?.[options.browser]
  if (!engine) throw new Error(`Playwright does not provide ${options.browser}`)
  const browser = await engine.launch({
    ...(options.executable && { executablePath: options.executable }),
    headless: true,
  })
  const results = []
  let version
  try {
    version = browser.version()
    for (const viewport of options.viewports)
      results.push(await auditViewport(browser, options, viewport))
  } finally {
    await browser.close()
  }
  const dprComparisons = compareDpr(results, options.tolerance)
  const failed =
    results.some((result) => result.failures.length) ||
    dprComparisons.some((entry) => entry.differences.length)
  const report = {
    url: options.url,
    browser: options.browser,
    browserVersion: version,
    tolerance: options.tolerance,
    passed: !failed,
    results,
    dprComparisons,
  }
  const json = JSON.stringify(report, null, 2)
  if (options.output) {
    await mkdir(dirname(resolve(options.output)), { recursive: true })
    await writeFile(options.output, `${json}\n`)
  }
  console.log(json)
  if (failed) process.exitCode = 1
}

try {
  await main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
