# Async state

## Define ownership and lifetime

Identify what a request belongs to: route navigation, a resource key, a user action, or an independent background job. Its response is only relevant while its owner is still current.

Represent distinct user-visible states such as initial loading versus refreshing or loading more where that distinction matters. Keep previously valid data visible during refresh when the feature permits stale data, and show retry feedback without discarding useful content. A different resource key may require resetting data to prevent displaying the wrong resource.

Use the data-fetching and caching library already present in the application when it provides the lifetime and invalidation semantics needed. Local hooks and effects are appropriate for independent feature requests without duplicating a centralized cache.

## Cancel stale reads

For effects that load a resource, create an abort controller for each execution. Pass the signal through every request and check cancellation before updating state after asynchronous work. Some operations can complete despite cancellation, so guard the commit as well as the request. Cleanup must also stop timers, observers, and active streams belonging to that execution.

For example, a simple React resource read can use an explicit result state:

```tsx
useEffect(() => {
  const controller = new AbortController()
  const { signal } = controller
  setResult({ status: "loading" })

  const load = async () => {
    try {
      const data = await getItem(itemId, signal)
      if (!signal.aborted) setResult({ status: "success", data })
    } catch (error) {
      if (!signal.aborted) setResult({ status: "error", error })
    }
  }

  void load()
  return () => controller.abort()
}, [itemId])
```

Here `getItem` is a stable service import and the result belongs to the selected `itemId`. For asynchronous reads from props or local callbacks, account for their actual dependencies. Verify React Strict Mode setup/cleanup and rapid key changes. An earlier execution's completion must never clear a later execution's busy or error state.

## Mutations and duplicate actions

- Bind busy and error feedback to the exact operation. Keep unrelated actions enabled where safe. An async button can render pending state, but an operation that must exclude duplicates may also need a synchronous in-flight guard before starting a request.
- Capture the target resource ID when the operation starts. Decide which resulting state belongs to that target and which updates may affect the currently visible screen.
- For server-supported idempotency, reuse a key for retries of the same logical operation. Generate a new one for a distinct intent. Clear or supersede retained keys when they are no longer valid. Guard on the client and rely on the server's contract to determine whether a mutation was applied following a network failure.
- Distinguish canceling a local observation from actually canceling a server job. Use the server's explicit cancellation operation when the user requests cancellation of remote work, if supported.
- For optimistic changes, define rollback or reconciliation and handle ambiguous outcomes by refreshing authoritative state when appropriate.

## Cursor pagination and merging

For a cursor-based list, preserve the active resource/filter identity along with the next cursor. Reset or invalidate pending work when the filters change. Treat cursor values as opaque.

1. Prevent concurrent load-more requests for the same page unless the API and merge strategy explicitly support them.
2. Stop when the API indicates exhaustion. If a nonterminal cursor repeats without progress, present a recoverable error or follow the API's documented semantics.
3. Merge data by stable item identifier. Preserve the required sort or insertion order, updating duplicates when defined by the contract. For example, a `Map` keyed by ID preserves the first occurrence's position while later values replace earlier values. Other contracts may need a different policy.
4. Only replace the active cursor with the result of a valid request for the current resource. Loading newer data and loading earlier history can have separate cursors.

Exercise filtering while a page request is pending, duplicate items across pages, failure on a later page, retry, and end of results.

## Poll background work

Choose a poll interval based on the API and user experience. Prefer scheduling the next poll after the current await completes, so slow requests do not unintentionally overlap. Use backoff when appropriate for persistent errors or service limits. Stop when the resource becomes terminal or observation ends, and clear both the pending timer and request on cleanup.

For multiple jobs, keep stable job IDs and rely on their lifecycle to decide what requires polling. A job completing while loading the initial page is a possible race. Reconcile with an authoritative resource read when a terminal status changes the displayed data. If a poll fails, keep existing data and allow the next permitted retry according to the desired policy.

## Persist preferences

Persist UI preferences such as layout mode using the application's storage abstraction. Handle absent, malformed, obsolete, or unavailable storage. Define behavior when the storage key changes and account for server rendering if applicable. Cross-tab synchronization should follow the feature's actual requirements. Keep secrets and authentication state within the host application's established session handling.

## Verification scenarios

Target the transitions affected by an async change: unmount or navigation before a read finishes, a slower old response arriving after a new one, duplicate clicks, failures followed by retry, overlapping reads, empty results, and jobs that finish or are removed while polling. Use browser throttling, controllable mocks, or existing tests to force ordering where possible. Verify that controls, errors and data agree with the actual operation state.

## Diagnose async race conditions

Before changing a hook, trace the following representative timelines and write down the resource key and operation that owns each commit. Adapt the expected data-retention behavior to the feature.

| Event order                                                   | Expected invariant                                                         |
| ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Start read A, select B, finish B, finish A                    | B stays visible; A cannot overwrite B or clear its pending state           |
| Load list, begin page 2, change filter, resolve page 2        | Old page is discarded and cannot append to the new filter result           |
| Click submit twice before a React render                      | Only one request starts if the operation requires a single submission      |
| Mutation applied remotely, response interrupted, user retries | Reconcile or send the same idempotency key where supported                 |
| Poll active job, remove it, poll completes                    | Removed job is not resurrected; resources for its observation are released |

For actions that are independent of rendering, a synchronous ref or operation manager can close the window between repeated events. A visible `disabled` prop is still valuable feedback. Reset guards only for the execution that owns them. When overlapping actions are legitimate, track in-flight operations by ID rather than disabling the entire feature.
