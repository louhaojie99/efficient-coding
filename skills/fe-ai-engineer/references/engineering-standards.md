# Engineering standards

These are distilled React/TypeScript frontend defaults. Use them when establishing a new convention or when compatible with the host project. Existing repository rules, framework requirements, and explicit user choices take precedence.

## Structure and naming

| Where                      | Purpose                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `src/pages/Feature/`       | Route-facing screen, feature-specific `components/`, `hooks/`, and `helpers/`      |
| `src/components/`          | Business components shared across features                                         |
| `src/components/ui/`       | Domain-independent UI primitives with typed props                                  |
| `src/router/`              | Route registration and route-specific loaders, actions, redirects and revalidation |
| `src/services/`            | API contracts and HTTP calls                                                       |
| `src/hooks/`, `src/utils/` | Application-wide reusable hooks and pure utilities                                 |
| `src/styles/`              | Global styles and the Tailwind theme                                               |
| `src/assets/`              | Organized images, icons, fonts and videos                                          |
| `mocks/`                   | Development API handlers; shared parsing and in-memory state in `helpers/`         |
| `packages/`                | Shared code when several applications need the same implementation                 |

Prefer PascalCase component files, folders and export names. Use `index.tsx` for a component directory entry when that convention is adopted. Pure helper and hook filenames can use lower camel case; hook names start with `use`. Use a clear descriptive name for each separate responsibility. Separate imports, exported prop declarations, and component definitions with blank lines. Give reusable pure helpers a brief JSDoc describing purpose or special return behavior. Avoid a generic catch-all utilities directory inside a feature.

## React and TypeScript defaults

- Use named React runtime imports and type-only imports for exclusively type uses. Prefer named exports and `const` arrow functions for custom components, hooks and utilities.
- Define an explicit exported `XxxProps` when a component accepts props. For ordinary components with props, default to `export const Xxx: FC<XxxProps> = (props) => { ... }`. Components without props use `()`. For generic components, preserve caller inference with a generic arrow function and typed parameter. Document each custom prop and callback with a concise JSDoc, including fields within custom nested types, using the repository's documentation language. Declare callback parameter and return types explicitly. Native and third-party attributes retain their original types.
- Accept the whole props object and destructure needed values at the top of the body when using the presentational component convention. Name the remaining spread `restProps`. Forward supported attributes deliberately and compose caller callbacks with internal handlers.
- Keep props read-only. Use stable keys for lists that can insert, delete or reorder. Avoid nested ternaries and tightly compressed multi-branch expressions. Use explicit branches or a mapping when several cases are meaningful.
- Keep component-owned state local, derive values from props or state when possible, and use shared state (for example Zustand where already used) for independent components that need it. Keep timers, event listeners, subscriptions and in-flight reads within a clear cleanup lifetime.
- Split independently meaningful render blocks and feature-specific hooks or pure transformations when complexity justifies it. Default to at most 350 lines per new page or component file when no host convention overrides this preference. Include imports, types, comments and blank lines in the count. Existing large files can receive localized fixes; additions with independent responsibilities belong in separate modules. Prefer clear responsibilities over line-count compression.

```tsx
import type { ComponentProps, FC } from "react"

export type ActionButtonProps = ComponentProps<"button"> & {
  /** Called after the native click event has been accepted. */
  onAction?: () => void
}

export const ActionButton: FC<ActionButtonProps> = (props) => {
  const { onAction, onClick, type = "button", ...restProps } = props

  return (
    <button
      {...restProps}
      type={type}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) onAction?.()
      }}
    />
  )
}
```

In a host project with an established Button primitive, implement feature actions using that primitive, retaining its contract. For asynchronous actions see [Async state](async-state.md).

## Service and mock defaults

Use a single HTTP request abstraction. Keep each service file focused on its API resource. Export typed request/response contracts from an existing shared contract module (for example `services/types.ts`) or generated schema. For authored API types, include concise JSDoc for types and fields. Export named arrow-function operations with explicit Promise results and a brief description. When using a centralized `types.ts`, prefer `import type * as ApiTypes from "./types"` in resource service modules to avoid duplicating contract declarations. Service functions accept operation data and purposeful options such as an abort signal. Route or feature code owns user feedback, validation workflows, orchestration, and domain-specific error mapping. Existing request/response envelopes and transport rules remain authoritative.

Organize mock handlers by the same resource boundaries as services. Reuse contract types, synthetic data and a shared response implementation. Match method, path, status and response shape. State stays in the development mock server, and frontend code calls the same service entry point in either mode. See [API and mock](api-and-mock.md).

## Styles and assets

Prefer the project's utility classes or component styling conventions. With Tailwind v4, use canonical classes, semantic tokens, appropriate variants, and existing class composition helpers. In a Tailwind utility-first project, default to utility classes for component styling. Reserve global CSS for theme/setup and genuinely global rules. After editing utility classes, use the configured canonical-class autofix when available and rerun the relevant lint. Keep icons consistent with existing assets and reuse available icons. Provide appropriate high-density resources and intrinsic image sizing.

Use a clear visible focus state on controls. A border, underline, background, or color change can work when contrast and visibility are sufficient. Favor concise, component-level focus indicators over heavy decorative outer rings where both meet the accessibility requirements. Keep indicators distinguishable in all interaction states. See [Tailwind engineering](tailwind-engineering.md) and [Responsive layout](responsive-layout.md).

## Delivery agreements

- Preserve the repository's formatter and commands. Prefer the narrowest relevant checks and run broader checks when the changed module or shared surface warrants them.
- Use existing tests, type checks and browser verification. By default avoid creating unit-test files unless explicitly requested or required by the host project.
- Respect repository instruction files and edit project conventions only when the user asks to change them.
- Follow the project's Git policy. Where an Angular-style conventional commit is used, format a requested message as `<type>(<scope>): <subject>` in the project's message language. Generating commit text alone does not authorize performing a commit. Default to Chinese descriptions and Chinese commit subjects when working in a Chinese-language project with that convention. Keep task summaries and risk notes in the user’s language.
- Report what was delivered, what evidence confirmed the behavior, and material risks or remaining verification gaps. Keep explanations proportional to the user's task.
