# API and mock engineering

## Service boundaries

Keep a single established HTTP transport abstraction within the application. Services translate typed operations into requests (path, method, query, body, relevant headers, signal). The feature or router owns loading state, user-facing error mapping, navigation and orchestration.

Define request and response contracts in the project's existing type organization. Reuse them from callers and development mocks. Generated contracts can remain the source of truth where available. Type assertions on parsed JSON do not validate runtime data. Validate inputs and response shapes at the boundary when the contract or failure modes warrant it.

For an existing API integration, inspect the documented contract and existing client behavior before introducing another convention. A service function can expose a narrow cancellation option alongside its operation-specific data:

```ts
import { request } from "./request"

export type Item = { id: string; title: string }
export type ItemPage = { items: Item[]; nextCursor: string | null }
export type ListItemsParams = { cursor?: string; limit: number }

export const listItems = (params: ListItemsParams, signal?: AbortSignal): Promise<ItemPage> =>
  request.get<ItemPage>("/api/items", { params, signal })
```

The example deliberately uses a generic collection and an illustrative response. Adapt the response envelope and parameter names to the real API.

## Transport behavior

If the task requires creating or repairing a client, handle the relevant transport behavior centrally:

- Join the base URL according to environment configuration and the project's development proxy rules. Preserve the meaning of absolute URLs and existing query parameters.
- Encode query values according to the server contract, including null/omitted values, arrays, booleans and values containing special characters. Encode dynamic path segments.
- When serializing JSON bodies, supply the appropriate content type. Pass `FormData` through unchanged and let the browser set the multipart boundary. Support other body types when the client actually uses them.
- Handle HTTP status errors, no-content responses and the supported JSON media types. Preserve status and structured error details for callers, including when an error response cannot be parsed as expected.
- Keep separate response methods when consumers need raw binary content or a readable stream. An eagerly parsed body cannot later be streamed or read again from the same response.
- Preserve abort signals, credential policy and request-specific options according to the established architecture. Scope sensitive request headers to intended API destinations. Avoid logging credential or personal data.

Treat timeouts, permission/session handling and retries according to the project's actual contract. Automatic retries of mutations require particular care when the outcome is ambiguous. See [Async state](async-state.md) for operation-level reconciliation.

## Development mock architecture

Prefer the project's existing mocking approach. In a Vite application where local server-side state is needed, a development-only plugin using `configureServer` can serve the same HTTP routes consumed by the app. Keep it out of production and enable it through an explicit mode. For example:

```ts
export default defineConfig(({ command, mode }) => {
  const mock = command === "serve" && mode === "mock"

  return {
    plugins: [react(), ...(mock ? [createMockPlugin()] : [])],
    server: {
      proxy: mock ? undefined : realApiProxy,
    },
  }
})
```

Here `react`, `createMockPlugin`, and `realApiProxy` stand for the project's installed plugin and configurations. Preserve unrelated proxy routes. When real and mock APIs both run against the same frontend origin, keep their development session/storage settings isolated as needed to avoid restoring a session in the wrong environment.

For the plugin design:

1. Create an in-memory, synthetic state per mock server instance. Initialize related resources with consistent IDs and predictable defaults. Expose a reset mechanism only when a workflow requires it.
2. Match requests by HTTP method and pathname, including dynamic segments when needed. Route matching should leave unrelated requests to the next middleware. Distinguish unknown mock endpoints and unsupported methods according to the contract so accidental requests do not silently look successful.
3. Group handlers by API resource or feature as the mock grows. Share request parsing, state, and response construction. Keep domain-specific test rules within the corresponding synthetic resource.
4. Parse request bodies with appropriate limits. Use a maintained multipart parser if needed. Return the same status, headers, response shape and relevant error semantics as the real interface.
5. Return binary and streaming responses in their native forms where the client expects them. Schedule mock async jobs and stream events within their own lifetime. Stop resources when the response closes or the server shuts down.

For frameworks that already use a service worker or request interception library, adopt the same contract and state principles through that existing mechanism instead of adding a second mock system.

## Make it useful for end-to-end feature work

A mock should let a user complete the real feature flow through the UI. Wire up related operations together. For instance, after creating a synthetic item, its list and detail endpoints should agree on the result. If a synthetic job becomes terminal, future reads and generated events should reflect that state. Use controllable delays and failure states to reproduce out-of-order requests and meaningful retries.

Use invented fixtures, identifiers, accounts, documents, and data. Document any behavior simulated only by the mock, and distinguish local development semantics from the real service contract.

## Verify

Exercise the actual client against the mock for success, a documented failure, empty state, and mutations as appropriate. Compare methods, path parameters, query semantics, response envelopes, statuses and relevant headers against the documented service. Verify the mode switch and that mock responses cannot be selected in production by accident. If the real service is unavailable, report the result as mock-backed verification.

## Contract-to-UI checklist

For a resource with a list and mutation, follow one actual user action end-to-end before adding optional helpers. For example, a collection feature can map `GET /api/items`, `POST /api/items`, and `DELETE /api/items/:id` to typed service operations. A create through the UI should update or refresh the list, and a later detail/list read should see the same synthetic record. Check the documented empty-page representation and pagination boundary. If a mutation fails, preserve the selection or draft so the user can retry; use its documented status/code to decide the feedback.

In the mock, keep response construction separate from domain state. A route handler should mutate only the synthetic resource it owns and return the expected contract. In the frontend, avoid a mock-only branch for core application behavior. This exercises the same request and service entry point used against the real backend.
