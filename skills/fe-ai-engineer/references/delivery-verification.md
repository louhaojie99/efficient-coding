# Delivery verification

Verification should track the requested change, its failure modes, and the shared surfaces affected by it. Keep the scope proportional to the task. Use the host project's commands and browser tooling before introducing new infrastructure.

## Select checks

| Change                                   | Checks to consider                                                                                    |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Local text or presentational tweak       | Formatting, targeted lint, visual check at relevant viewports                                         |
| Component props or common primitive      | Type check and representative existing/new call sites; keyboard interaction and states                |
| Tailwind layout or design implementation | Canonical-class lint if configured, viewport checks, CSS geometry, overflow, screenshots              |
| Route or loader                          | Deep link, direct refresh, forward/back, navigation during loading, redirects and action revalidation |
| Forms and mutations                      | Normal submit, invalid input, server error, rapid duplicate activation, retry and success feedback    |
| API or mock                              | Request method/path/body, response/status, state transitions, real/mock mode behavior                 |
| Async reads, polling, streams            | Controlled ordering, fast resource change, cleanup, terminal transitions and recovery                 |
| Shared library or build configuration    | Relevant consumers, package exports, type checks, affected production builds                          |

A representative pnpm monorepo might expose `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, and `pnpm build`. Discover the local scripts before running them. Use a build when bundling, dependency changes, or final integration warrants it. If it already includes type checking, avoid unnecessarily repeating the same check. Keep auto-format and lint fixes within the intended files whenever possible.

## Browser workflow

Use the project's browser tooling first. An available tool such as [agent-browser](https://skills.sh/vercel-labs/agent-browser/agent-browser) can run an interactive walkthrough. Put repeatable regression checks in the project's existing test suite when the change warrants them.

1. Determine the actual route and environment, real or mock. Start or reuse the project's development server with its supported command. Verify it serves the intended app before testing. Test with synthetic data or a suitable authorized environment.
2. Exercise the user journey through normal UI controls. Inspect the console for relevant exceptions and the network for failed or duplicate requests connected to the feature. An expected rejection in a deliberately tested failure path does not itself establish a defect.
3. Force the relevant edge states using the project's mocks, fixtures, existing integration tools, or network controls. Test interactions against the feature's state, not solely isolated DOM snapshots.
4. For a reported visual regression, inspect the original failing dimensions and state first, including expanded dialogs/menus and scroll positions. Then check nearby breakpoints or other affected dimensions.
5. Check keyboard access, visible focus, escape/dismissal and scrolling where applicable. Verify the actual outcome after interaction, such as updated data, retained draft, updated URL, or removal of a pending item.

## Layout measurement helper

When Playwright is available, the bundled [viewport audit script](../scripts/viewport-audit.mjs) can measure document geometry and chosen element bounds across a CSS viewport/DPR matrix. It navigates to a page and reads geometry. It does not drive the feature's interactions.

Run the script from the target project's working directory so it can resolve the project's `playwright` or `@playwright/test` package. The corresponding browsers must be installed. An existing compatible package path or browser executable may be passed explicitly when necessary. Use `--help` to see options.

```sh
node /path/to/fe-ai-engineer/scripts/viewport-audit.mjs \
  --url http://localhost:5173/dashboard \
  --viewport 375x812@1 --viewport 1023x768@1 \
  --viewport 1024x768@1 --viewport 1512x840@1 \
  --viewport 1512x840@2 \
  --selector 'header' --selector 'main' \
  --screenshot-dir /tmp/layout-audit --output /tmp/layout-audit.json
```

Use selectors representing geometry relevant to the task. Hidden or absent elements are recorded separately, since a mobile-only control may correctly be absent on desktop. Use `--expect-visible` for an element expected to exist and be visible in every selected case. Width overflow or failed navigation yields a failing exit status. DPR comparisons flag changes in document and specified element geometry at the same CSS viewport, including visibility changes, subject to a small rounding tolerance. Inspect screenshots separately for appearance, and exercise interactive states with the host's browser tools. Tool limitations or unavailable browsers must be reported as gaps rather than counted as passes.

## Diagnostic examples

| Observation                                    | Inspect next                                                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Loading spinner keeps running                  | The initiating operation and every terminal path; whether stale `finally` updates belong to the same request |
| Page jumps during streaming                    | Which element actually scrolls; bottom-follow state, content resize and anchor restoration                   |
| List entry duplicates on load more             | Stable IDs, cursor progress and concurrent load-more requests                                                |
| Dialog cannot submit on short viewport         | Actual fixed height and overflow ancestors; focus and scroll reachability                                    |
| Route appears correct but refresh fails        | Router config, loader input, nested route handling, production fallback configuration                        |
| Local build succeeds but shared classes absent | Tailwind CSS entrypoint, workspace source scan and emitted selectors                                         |

## Completion evidence

Report what changed and the checks that actually ran. Include meaningful outputs such as successful build, browser/viewport coverage, verified interactions or contract behavior. Identify whether checks used synthetic mock responses, real services, static inspection, or calculated geometry. If checks fail, distinguish a relevant failure, an existing unrelated failure supported by evidence, and an unavailable capability. Give remaining risks or unverified cases briefly. Do not claim a completed behavior from a static check alone when the behavior needs runtime evidence.
