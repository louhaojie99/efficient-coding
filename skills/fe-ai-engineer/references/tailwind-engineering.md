# Tailwind engineering

Use this for utility-first implementation and Tailwind v4 configuration, including monorepos. Inspect the installed version and CSS entry point first, since v3 and v4 use different theme and scanning mechanisms.

## Theme and utility decisions

1. Inspect semantic CSS tokens, current design primitive variants, dark mode, and the project's spacing/type scale. Reuse existing tokens for matching roles. Keep component-specific values local while they are specific to one component.
2. At the default v4 `--spacing: 0.25rem` and a 16px root size, `gap-3.25` = 13px, `w-50` = 200px, and `-right-5.5` = -22px. Derive an equivalent utility from the actual theme before replacing arbitrary values. Retain an arbitrary value for a deliberate design measurement with no equivalent.
3. Use responsive variants and state variants for actual mode changes. Select a reusable class group or variant map for related states. Choose existing token names before introducing more semantic roles.
4. Use static class literals or complete literal options. Dynamic fragments such as `` `bg-${color}-500` `` may not be discoverable by the compiler. Use inline style/CSS variables for truly dynamic numeric values when the project permits them.

A common composition pattern in React uses an existing `cn` that resolves class conflicts using `tailwind-merge`:

```tsx
// Each variant contains complete class literals discoverable by Tailwind.
const toneClass = {
  normal: "border-border text-foreground",
  danger: "border-destructive text-destructive",
}

const className = cn("min-w-0 rounded-md border px-3 py-2", toneClass[tone], callerClassName)
```

Check the merging library version and custom theme configuration when a consumer's override is unexpectedly lost. CSS cascade and generated selector order still matter for non-conflicting classes.

## Tailwind v4 theme and workspace sources

An illustrative CSS entry point for a new app:

```css
@import "tailwindcss";
@import "./theme.css";

/* Path relative to this stylesheet; only include a real shared package. */
@source "../../../packages/ui/src";
```

```css
@theme {
  --color-background: #ffffff;
  --color-foreground: #172033;
  --color-ring: #315ec8;
  --breakpoint-wide: 120rem;
}
```

The colors are generic examples. Use the actual application's design tokens. Keep breakpoint units consistent with existing breakpoints so generated variant order is predictable. Use local arbitrary breakpoint variants for local design needs. A shared token belongs in the theme when independently reused. If a package is located outside auto-detected sources, register the correct source path and verify the final bundle includes its utilities.

## Monorepo lint configuration

When a project already uses Oxlint and `eslint-plugin-better-tailwindcss`, the rule must resolve each app's own Tailwind entry point. A generic configuration pattern:

```ts
import { defineConfig, type OxlintOverride } from "oxlint"

const overrides = ["apps/site", "apps/dashboard"].map((app): OxlintOverride => ({
  files: [`${app}/src/**/*.{ts,tsx}`],
  jsPlugins: ["eslint-plugin-better-tailwindcss"],
  rules: {
    "better-tailwindcss/enforce-canonical-classes": [
      "error",
      { cwd: app, entryPoint: "src/styles/index.css" },
    ],
  },
}))

export default defineConfig({ overrides })
```

The example assumes the installed plugin supports these options and the app paths and theme entry points exist. Additional class-bearing props or class variables may need project-specific selectors. If the rule already operates in the repository, autofix changed files, inspect the diff, and rerun the project's configured lint. Avoid disabling the rule to silence an actual class mismatch.

## Diagnose a style discrepancy

| Symptom                                       | Inspect first                                                  | Resolution                                                            |
| --------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| Class has no effect                           | DOM class, computed styles, emitted CSS, compiler source paths | Correct the class or register its source; check version/theme         |
| Caller cannot override a default              | `cn` merge output and competing CSS selectors                  | Fix composition precedence or configure custom conflict groups        |
| Desktop style appears early/late              | Actual CSS viewport, generated media queries, breakpoint units | Use measured CSS width and a consistent breakpoint definition         |
| Panel leaks long text or code                 | Intrinsic size and flex/grid item's min-size                   | Set `min-w-0` / `minmax(0, 1fr)` and local overflow where appropriate |
| Shared component has different styling by app | Each app's theme and source scan                               | Align the semantic token contract and source inclusion                |

For viewport/height debugging, container queries, and browser geometry checks, use [Responsive layout](responsive-layout.md).
