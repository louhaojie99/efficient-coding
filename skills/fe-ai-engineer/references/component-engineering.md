# Component engineering

## Locate responsibilities

Choose a structure compatible with the host project. A common React application shape has these boundaries:

| Boundary                   | Responsibility                                                                           |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| Route                      | Route registration, navigation, data loading and mutations owned by the router           |
| Page or feature            | Compose the screen and coordinate feature behavior                                       |
| Feature components         | Render feature-specific sections through explicit inputs and callbacks                   |
| UI primitives              | Render generic inputs, overlays, buttons, lists, and feedback using accessible semantics |
| Feature hooks and helpers  | Coordinate state or effects, or perform feature-specific pure transformations            |
| Shared utilities and hooks | Solve well-defined problems that have independent consumers                              |
| Service                    | Translate an operation into a typed HTTP call                                            |

Keep single-feature code near that feature. Promote it when reuse or a distinct responsibility justifies a shared boundary. In a monorepo, shared implementation must account for all consumers' dependencies, theme tokens, source scanning, and package exports.

Use the router's data APIs when the data belongs to navigation, a route-level action, or route-level error handling. Keep in-place interactions such as live search or a dialog mutation at their natural feature boundary if the project uses that pattern. Pass the navigation request's abort signal to data loading. Skip eligible revalidation only after identifying which URL changes leave the loader's data inputs unchanged. Continue to revalidate after relevant mutations.

## Design the component API

- Start from the existing primitive or native element API. Preserve its event handlers, accessibility attributes, supported refs, controlled/uncontrolled conventions, and class overrides. Keep generic inference when a component represents typed form fields or data items.
- Prefer composition for independently styled or interactive subparts of a dialog, menu, form, or list. Separate the stateful feature from presentation when that improves reuse or makes the transitions easier to verify.
- Use props that describe the component's behavior and domain-neutral data. Make a basic UI component usable without importing a page or executing a feature-specific service call.
- Give consumers control of business decisions such as allowed file types, error wording, and whether an action is permitted. Use a callback at the boundary where the consumer owns the side effect.
- Preserve the consumer callback when adding internal behavior. For interactive wrappers, define how `preventDefault`, disabled state, keyboard activation, and event propagation interact with the wrapper.

The host's React code style takes precedence. A simple typed wrapper can retain native props without manually enumerating the DOM API:

```tsx
import type { ComponentProps, FC } from "react"

export type SectionProps = ComponentProps<"section"> & {
  heading: string
}

export const Section: FC<SectionProps> = (props) => {
  const { heading, children, ...restProps } = props
  return (
    <section {...restProps}>
      <h2>{heading}</h2>
      {children}
    </section>
  )
}
```

If the repository uses a component library, its primitive's types and composition semantics are the starting point. With polymorphic or `asChild` buttons, verify that loading and disabled behavior actually blocks link and keyboard activation as intended. Native `disabled` behavior does not transfer automatically to a non-button element.

## Rendering and state

- Use stable item identities for lists that can change order or membership. An item's array index changes when the list is filtered or prepended.
- Keep derived values in rendering or pure helpers. Prefer a single canonical state when several controls represent the same fact. Use shared state only when independent consumers genuinely need a common source of truth.
- Factor out independently meaningful render blocks and hooks with a recognizable lifecycle. A one-off two-line expression rarely benefits from abstraction.
- When a page has multiple requests, allow independently usable sections to render while another section is loading or has failed when their data dependencies permit it.
- Apply an error boundary at the route or meaningful feature boundary if the project uses one. Handle rejected promises and event-handler failures in their own flow, since a render error boundary does not capture arbitrary asynchronous failures.

## UI primitives and accessibility

- Preserve semantic elements (button, native form controls, heading, link) and accessible names. Use a tested primitive for overlays or composite keyboard navigation when available in the project's stack.
- For controlled dialogs and drawers, implement open/close state, focus placement on opening, keyboard dismissal where appropriate, and focus return to the trigger. Use accessible titles and descriptions in accordance with the library.
- Connect form labels, descriptions, invalid state, and validation messages to the correct input. When adding loading state to a submit action, preserve form keyboard behavior and guard duplicate submission at the operation boundary if needed.
- Keep an unmistakable visible keyboard focus indicator on each actionable component. If replacing a default outline, verify that the replacement remains distinguishable across variants and backgrounds. Hover-only access can prevent keyboard and touch users from performing the same operation.
- Use existing design tokens and the project's class composition utility. Check text contrast and intentional overflow with long labels, icons, and dynamic errors before making a component reusable.

## Component changes to verify

Exercise the component through its real call site. Select relevant states: default, disabled, busy, invalid, empty, focused, and long/dynamic content. Where relevant, check Escape, Tab order, focus restoration, parent event handling, and the behavior of both controlled and uncontrolled callers. For changes to a shared primitive, verify representative existing consumers as well as the new one.

## Decide where a change belongs

| Request                                                   | Preferred ownership                                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Add a loading or disabled appearance used by many buttons | Shared Button primitive; verify existing variants and native/link semantics                |
| Add pending state for a feature submit                    | Feature handler or operation hook; pass busy state to the button                           |
| Label, description and error association for form fields  | Reusable form field/context abstraction                                                    |
| Add an API-specific validation rule                       | Feature form schema or helper; transport remains generic                                   |
| Add a table with long content                             | Table primitive or local scroll wrapper; keep feature columns and mutations in the feature |
| Display a shared sidebar or header on several routes      | Layout route; keep route-specific controls configurable                                    |

When wrapping native file input, omit unsupported controlled-value props from the custom API. Supply the selected `File[]` through a callback, retain the native event contract, and allow selecting the same file again when required. The owning feature decides what files it accepts and how uploading is orchestrated.

For a form-field wrapper, construct stable IDs for the field, description and error, using the framework's ID mechanism. Associate the native label and control, and conditionally include message IDs that are rendered. Keep required, disabled and invalid states consistent between field styling and control attributes. Test a real field by focusing its label and validating its error announcement and submit behavior.
