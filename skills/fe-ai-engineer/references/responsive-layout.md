# Responsive layout

## Establish the layout target

Collect the design's CSS viewport width and height, intended content dimensions, and the reported failing viewport if available. Separate these measurements:

- CSS viewport width and height determine how much layout space the page has. Record `innerWidth`, `innerHeight`, and when relevant `document.documentElement.clientWidth`.
- `devicePixelRatio` helps determine raster-image sharpness. Device display scaling and browser zoom can also change the available CSS viewport. Inspect both measurements when diagnosing a screenshot.
- A 3024-physical-pixel-wide screenshot from a DPR 2 environment can represent roughly 1512 CSS pixels of page content. Browser chrome, resize and zoom may alter the actual viewport, so measure it when possible.

Use CSS pixel geometry for layout, and maintain normal browser zoom. Avoid device-model, OS, or DPR rules that resize the entire UI. Use DPR or resolution media queries for resource selection or genuine rendering-density concerns.

## Choose width and height behavior

1. Identify which elements need to stay together, which can wrap, and which can change navigation or layout mode. The minimum space needed by those elements determines a useful breakpoint.
2. Start with a usable narrow layout. Add columns, sidebars, and desktop controls only when available space can contain them. Constrain reading or form widths on very wide screens while permitting appropriate work areas to expand.
3. Treat navigation mode and visual density independently. A compact desktop header can coexist with full desktop navigation. With a 1920px design, an intermediate layout can remain compact until the available CSS width justifies the original dimensions.
4. Choose height behavior separately. For short windows, allow page scrolling, compact or unstick a header where appropriate, and ensure critical controls remain reachable. Restrict scrolling to an inner panel only when its ancestors have a meaningful height constraint and its contents remain reachable.
5. Prefer content-driven media queries for application-wide structure and container queries for reusable components whose behavior depends on their allocated area.

## Keep coupled geometry synchronized

For a sticky header and desktop sidebar, define the header height at a common ancestor. Use that variable for the header, the sidebar's offset, and available-height calculations. If the header wraps at narrow widths, avoid using the fixed desktop height for that layout. Ensure the document or an intentional parent is the correct scroll container for sticky positioning.

Tailwind v4 example for a three-region application shell with illustrative dimensions:

```tsx
<div className="min-h-svh lg:[--header-height:4rem] min-[120rem]:[--header-height:5.5rem]">
  <header className="lg:sticky lg:top-0 lg:z-20 lg:h-(--header-height)">{headerContent}</header>
  <div className="flex min-w-0">
    <aside className="hidden shrink-0 self-start overflow-y-auto lg:sticky lg:top-(--header-height) lg:block lg:h-[calc(100dvh-var(--header-height))] lg:w-48">
      {navigation}
    </aside>
    <main className="min-w-0 flex-1">{pageContent}</main>
  </div>
</div>
```

Provide a usable navigation trigger in the narrow header. Where a drawer opens on mobile and is removed on desktop, close it when crossing the desktop breakpoint. This avoids an invisible modal overlay, focus trap, or body scroll lock. Use the same media query as the actual CSS breakpoint and clean up its change listener. Keep navigation accessible throughout the transition.

For nested flex and grid layouts:

- Apply `min-width: 0` to flex/grid items that need to shrink, and use `minmax(0, 1fr)` where a grid track must accept narrower content.
- In height-constrained stack layouts, use `min-height: 0` on the items containing a scroll region. Make the scroll region itself `overflow-y: auto`.
- Handle intrinsically wide content (tables, code blocks, long tokens) locally with an appropriate horizontal scroll or wrapping strategy. Check that the intended scroll region, rather than the entire document, is the element that spills.
- For short windows, consider a layout's minimum usable height and allow document scrolling when the available height falls below it. Use dynamic viewport units when the browser's dynamic toolbar affects available space.
- Keep overlays near their trigger with collision handling, a bounded width and height, and scrollable content as appropriate. Test focus and dismissal after resizing.

## Tailwind implementation details

Use the host project's actual version, theme and configured breakpoints. For an implementation using Tailwind v4, see [Tailwind engineering](tailwind-engineering.md) for canonical-class selection, theme tokens, class composition and source scanning across workspace packages.

## Resources

- Supply intrinsic image dimensions or an aspect ratio to reserve layout space. Use `object-fit` and cropping that preserve meaningful content.
- For responsive images, set `srcset` with width descriptors and `sizes` describing the actual rendered width. For fixed-size rasters, density descriptors can provide sharper alternatives. Keep SVG icons and text independent of physical-pixel density.
- Inspect narrow and wide compositions for cropping, and compare resource sharpness at the same CSS geometry across DPRs.

## Browser verification

Select cases based on the changed layout, its explicit breakpoints, and the reported failures. A desktop-heavy application might use the following starter matrix (CSS dimensions):

| Case                     | Representative sizes                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| Narrow                   | 320 × 568, 375 × 812                                                                                    |
| Actual breakpoint edges  | `b - 1`, `b`, and `b + 1` at a useful height, for each affected breakpoint `b`                          |
| Compact desktop          | 1440 × 900, 1512 × 840                                                                                  |
| Design viewport and wide | Supplied baseline, 2560 × 1440, 3840 × 2160 where relevant                                              |
| High density             | Same CSS viewport at DPR 1 and 2, or the reported DPR                                                   |
| Short                    | 844 × 390, 1024 × 400, 1440 × 320 where relevant                                                        |
| Zoom                     | Actual browser zoom, or the resulting equivalent CSS space if the tool only supports viewport emulation |

This matrix is a starting point. A targeted component fix may need only a few cases. Verification of browser zoom also needs actual zoom where the distinction matters, since viewport emulation alone cannot establish all zoom behavior.

At each applicable size inspect:

- Document overflow via `scrollWidth` versus `clientWidth`. Compare element bounding boxes against their intended container. Allow explicitly scrollable regions and use a reasonable rounding tolerance.
- Computed CSS sizes of design-critical controls, including sticky offsets and shared geometry. Compare relative geometry between identical viewport sizes at different DPRs.
- Clipped text, long labels, focus indicators, and key operations after scrolling the correct region to the end.
- Dialog and popover bounds, their relationship to the trigger, focus restoration, and crossing breakpoints with interactive elements open.
- Visual appearance with screenshots, since measurements alone do not establish usable composition or image quality.

Use the project's browser tooling if available (for example Playwright). Check relevant browser engines for features with varying support, and record dimensions, DPR, browser, the observed result and any remaining gaps.

For repeatable checks of document overflow, selector bounds and DPR consistency on loaded pages, use the optional geometry helper documented in [Delivery verification](delivery-verification.md). Exercise open overlays and user interaction separately when those are part of the acceptance conditions.
