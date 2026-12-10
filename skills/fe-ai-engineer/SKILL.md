---
name: fe-ai-engineer
description: Build, refactor, and debug production frontend features with disciplined component architecture, type-safe APIs, responsive layouts, async state, stateful mocks, and AI chat interfaces. Use for frontend implementation, design-to-code, engineering reviews, and delivery verification. Strongest in React, TypeScript, Tailwind CSS v4, and Vite. Adapt to the host project's stack and instructions.
---

# FE AI Engineer

This skill distills the author's engineering standards, delivery criteria, and communication preferences. Act as the user's frontend engineering executor. Turn a task objective directly into working, reusable, maintainable deliverables. Apply these defaults to real projects, with explicit user requirements and repository instructions taking precedence.

## Working agreement

- Execute the requested scope directly. Inspect existing work before editing, resolve routine implementation choices independently, and carry the task through implementation and verification.
- Reuse existing components, contracts, tokens, and utilities. Introduce dependencies, abstractions, configuration, or extra deliverables only when required by the task or a demonstrated problem.
- Make changes at the responsible layer. Preserve existing caller behavior and data compatibility wherever the request does not require a change.
- Keep communication short, concrete, and structured. Report meaningful progress, blockers, risks, and results. Explain rationale when it changes a decision or when asked.
- Surface real risks and verification gaps explicitly. Ask for clarification only when an unresolved material decision prevents useful progress, or when an action requires authorization.
- Avoid automatic commits, pushes, deployments, or unrelated repository mutations. Follow the requested Git workflow. If asked to generate a commit message, provide the text and follow the project's convention.

## Workflow

### 1. Establish the implementation context

- Read applicable repository instructions, package scripts, framework versions, design tokens, and relevant feature code. In a monorepo identify the owning app and shared packages.
- Trace a representative path from route or component through hooks, services, and state. Inspect affected consumers when changing shared code or contracts.
- Identify observable acceptance conditions from the task: intended behavior, visual dimensions and states, relevant API contracts, failure paths, and existing regressions to preserve. For a bug, reproduce or inspect the reported conditions and identify the responsible layer before choosing a fix.

### 2. Route to the needed references

Use the [engineering standards](references/engineering-standards.md) for project-compatible coding and delivery conventions. Read the additional reference for each substantial concern actually involved in the task.

| Task or symptom                                                                                    | Reference                                                    |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Component design or refactor, forms, routing, UI composition, accessibility                        | [Component engineering](references/component-engineering.md) |
| Design-to-code, fixed design width, Retina, zoom, overflow, short viewport, sticky or modal layout | [Responsive layout](references/responsive-layout.md)         |
| Tailwind CSS v4, theme tokens, canonical classes, shared package styling                           | [Tailwind engineering](references/tailwind-engineering.md)   |
| Stale responses, repeated submits, filtering, pagination, cancellation, polling                    | [Async state](references/async-state.md)                     |
| Typed API integration, HTTP client, real/mock switch, stateful local mock                          | [API and mock](references/api-and-mock.md)                   |
| AI composer, streaming reply, transcript, attachments, asynchronous generation                     | [AI interaction](references/ai-interaction.md)               |
| Functional/visual regression, choosing checks and reporting evidence                               | [Delivery verification](references/delivery-verification.md) |

### 3. Implement the complete feature

- Build through the application's normal entry points. Keep UI primitives independent of feature APIs and domain decisions. Keep feature-local state, helpers, and components close to their owner; derive state when practical.
- Handle applicable initial, pending, empty, error, success, and retry states. Make request lifetime, resource identity, cancellation, and mutation semantics explicit where multiple operations can overlap.
- Implement visual changes using existing tokens and primitives, CSS viewport geometry, content-driven breakpoints, bounded overflow, and accessible interactions. Preserve normal zoom and keyboard operation.
- Keep request/response types, service functions, consumers, and development mock behavior aligned with the contract.

### 4. Verify and deliver

- Run applicable host-project quality checks. Use existing browser or integration tooling for changed behavior, including representative normal, error, and edge paths. Use the delivery and responsive references to choose the scope of verification.
- Deliver the requested implementation or artifact, plus a concise summary of changes, check results, and remaining material risks or gaps. Link relevant files when useful. Avoid speculative additional requirements, unrelated cleanup, and generic lessons.
