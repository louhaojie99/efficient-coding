# AI interaction engineering

AI chat combines a long-lived interactive transcript with operations that may outlive individual page renders. Use the backend's actual conversation, message, stream and job contracts. The UI can be divided into reusable presentation, session orchestration, and adapters for those contracts.

## Component boundaries

Separate the following where they have distinct responsibilities:

- Conversation transcript and message display, including code or table rendering, actions and status feedback.
- Composer with text input, submit controls, optional attachments and model or mode selection.
- Conversation history and navigation, where the feature supports it.
- Session hook or state manager responsible for the active conversation, pending actions, streaming and reconciliation.
- Transport adapters for loading messages, sending, observing the reply, and canceling or retrying a job when supported.

Render message and composer components from explicit props and callbacks. Supply actual models, permissions, accepted file types, limits, status options and actions from the feature or its configuration. Keep protocol identifiers and provider-specific behavior inside the owning transport or session layer.

## Composer behavior

- Use a form for submission. When Enter submits and Shift+Enter inserts a newline, guard the key handler against active IME composition, modifier/keyboard behavior specified by the product, and an event the consumer has already prevented. Verify that composition confirmation cannot submit a partial message. Trigger the form's normal submit path to preserve validation and guards.
- Bound automatic textarea growth and allow the textarea itself to scroll at its maximum height. Keep the toolbar and sending control reachable on short screens. Expose appropriate accessible names for tool and icon buttons.
- Validate the current send intent, prevent duplicate submission, and display errors without losing text or attachments the user may wish to correct. Define when the draft is cleared based on the operation outcome.
- Reflect the operation accurately: sending a request, receiving reply text, processing a background task, and canceling work may require different controls. Only offer cancellation/retry actions supported by the session contract.

Browser-native speech input, if requested, needs feature detection, permission/error feedback, a distinction between stopping and canceling, and recognition cleanup on unmount. Ignore callbacks from a superseded recognition instance. Respect the configured language and preserve the draft according to the product's behavior.

## Streaming replies

Use the existing streaming client when available. When the interface uses SSE, choose native `EventSource` when its HTTP and connection semantics suit the method and authorization, or a fetch-based reader with a suitable parser when custom request handling is needed.

For fetch-based SSE, chunks can split UTF-8 code points, field lines and events. Decode bytes incrementally, accumulate incomplete frames, and emit events only at protocol boundaries. A parser must handle relevant SSE framing semantics, including CRLF/LF, multiple `data` lines, and comments. Prefer a maintained implementation when the protocol needs full SSE behavior such as event IDs and reconnect handling. With JSON payloads, validate the event type and required fields before deciding how to update the UI.

Give each stream a session/request identity and its own abort controller. Ignore stale events when switching conversations or starting a replacement reply. Release reader resources on completion or cancellation. Distinguish a final protocol event, transport failure, and intentional cancellation. A closed connection alone may leave a server job running.

Treat stream updates as provisional until the protocol guarantees persistence. If the server exposes an authoritative message or task endpoint, reconcile the stream with it on completion or recovery. Prevent one reply from appearing twice when final messages arrive. When streaming is unavailable and the API offers a task status endpoint, a poll-based fallback can continue to represent progress. Use appropriate reconnect/resume semantics if supported by the server rather than blindly resubmitting a prompt.

## Background job coordination

For asynchronous generation, track active jobs by stable ID and map the server's actual lifecycle into the UI status model. Keep persisted messages and transient streamed text distinguishable in local session state so they can be reconciled.

- If a task is created together with a sent message, use the returned message and task IDs for reconciliation. Keep action identity across appropriate retries when supported by the server.
- Poll running jobs without overlapping requests and stop observing terminal or removed jobs. A job may complete between the initial message fetch and first status query. Refresh authoritative messages when a terminal state could have changed the transcript.
- When receiving a result for an earlier conversation, update any appropriate cache by that conversation's identity. Render it only in its own active view.
- For remote cancellation or retry, use the server's operation if defined. Handle the resulting task identity and status transitions; locally stopping the stream merely stops local observation.

See [Async state](async-state.md) for cancellation, in-flight guards, cursor pagination and idempotency details.

## Transcript scrolling

Follow the bottom while the user is reading the latest message, including when streamed text or other async content changes height. Track whether the scroll container was near the bottom before content changes (for example with a small configurable threshold). A `ResizeObserver` on the content and container can keep sticky-bottom behavior synchronized with changing geometry.

When the user scrolls away from the bottom, preserve their reading position and offer a jump-to-latest control. Clicking it re-enables following. When prepending earlier messages, record an anchor or distance from the bottom, then compensate for the added content once the render commits. Keep the anchor stable through subsequent layout changes where they matter, such as image loading. Coordinate restoration with browser scroll anchoring to avoid double compensation.

Disconnect observers and cancel pending animation frames when the conversation view is removed. On conversation switches, reset the intended scroll behavior based on the new transcript. Verify latest following, manual upward scrolling, prepending history, and responsive resize while a reply streams.

## Attachments

Represent each pending file with a stable local ID and its operation state. Associate any server file ID once returned. Separate upload completion from later processing or parsing when the service does both. Keep the allowed file types, sizes and count configurable from the feature contract. Client-side checks provide early feedback and the server still owns authoritative validation.

For multiple uploads, keep an abort controller and any polling timer per file. Removing one file cancels its local work, and late callbacks for deleted files must be ignored. Revoke object URLs and release resources on removal and unmount. If removing a server-side file or stopping remote processing is part of the contract, perform that distinct operation. Submission eligibility should reflect which attachment states the server accepts, and retries should preserve the correct logical file identity.

## Rich message rendering

Use the existing Markdown renderer where possible. Render untrusted model output as inert content. Keep raw HTML disabled or use a suitable sanitizer if the product explicitly supports HTML. Apply the project's link and external resource policy. Treat code blocks as display and copying content, and constrain wide tables and code to their own scroll regions so the transcript fits narrow viewports. Preserve keyboard access and readable error/status feedback while text is changing.

## Verification scenarios

Select the scenarios relevant to the implemented feature and backend contract:

- Enter, Shift+Enter, IME text composition, failed submit and rapid duplicate send.
- Normal incremental reply, events split across chunks, interrupted transport and explicit finish.
- Switch conversation while a request or stream is pending; receive a late completion from the previous one; reopen a conversation with an already-running job.
- Scroll at the bottom, read older messages while receiving content, prepend history, and jump to the latest reply.
- Remove an attachment while uploading or processing, retry a failed operation, and unmount with multiple files pending.
- Terminal success/error/cancellation and reconciliation against persisted messages without duplicates.
- A narrow or short viewport, long Markdown content and keyboard navigation across composer controls.
