<h1 align="center">Efficient Coding</h1>

<p align="center">AI coding skills, engineering practices, and productivity tools.</p>

<p align="center"><img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18" alt=""> <a href="README.md">中文</a> · English</p>

<p align="center">
  <a href="#open-source-projects">Open Source Projects</a> ·
  <a href="#skills">Skills</a> ·
  <a href="#mcp-servers">MCP</a> ·
  <a href="#engineering-practices">Engineering</a> ·
  <a href="#ai">AI</a> ·
  <a href="#developer-tools">Developer Tools</a> ·
  <a href="#learning-resources">Learning Resources</a>
</p>

## Open Source Projects

| Project | Description |
| --- | --- |
| [`pro-components`](https://github.com/louhaojie99/pro-components) | Enhanced reusable React components built on Ant Design. |
| [`shadcn-react-admin`](https://github.com/louhaojie99/shadcn-react-admin) | Admin dashboard template built with React, TypeScript, Vite, and shadcn/ui. |

## Skills

Install a skill from this repository with `npx skills add louhaojie99/efficient-coding --skill <name>`. Add `-g` for global installation.

**Prototyping**

| Skill | When to use | Codex invocation |
| --- | --- | --- |
| [`prototype`][prototype] (external) | Your manager has an idea for a new product, such as a sports venue booking platform. Draft a one-page PRD and prototype the core flows for customers and venue staff. | `$prototype` |
| [`poteto-mode`][pstack-poteto-mode] (external) | You have requirements and two ways to design the interaction. Use the [Prototype playbook][pstack-prototype] to try choosing a venue first and choosing a time first before settling on a flow. | `$poteto-mode` |

<details>
<summary><strong>Usage guide</strong></summary>

> Scenario 1: Turn a product idea into a PRD and a prototype

Install `prototype` from your project terminal. Add `-g` to use it across projects.

```bash
npx skills@latest add mattpocock/skills --skill prototype -a codex
```

```text
Goal: My manager wants a sports venue booking platform where customers book online and venue staff manage time slots and reservations.

Implementation:
  Draft a one-page PRD with target users, first-release scope, core workflows, and open business rules.
  Use $prototype and mock data to build the customer booking flow and the staff reservation dashboard.

Verification:
  Customers can pick a slot and submit a booking. Staff can see the reservation and update its status.
  Share the PRD draft and clickable prototype for review. Flag assumptions about business rules and leave Git operations to me.
```

> Scenario 2: Compare two booking flows

Install `poteto-mode` from your project terminal. Add `-g` to use it across projects.

```bash
npx skills@latest add https://github.com/poteto/plugins/tree/main/pstack/skills/poteto-mode \
  --skill poteto-mode -a codex
```

```text
Goal: Use the requirements to compare choosing a venue first with choosing a time first.
Source: [Paste a Vibe Coding conversation, a link to an online document (DingTalk, Feishu, Google Docs, etc.), or a Markdown file path.]

Implementation:
  Use $poteto-mode with playbooks/prototype.md to build two switchable flows with the same mock data in a separate folder. Ask me for a copy if you cannot access the source.
  Use HTML, local precompiled Tailwind CSS, vanilla JavaScript, and inline SVG. Download the CSS and link it with a relative path. Use no frameworks, npm, build tools, or CDNs.

Verification:
  Open index.html directly in a browser. Try a successful booking and an unavailable time slot in both flows. Check the console for errors.
  Share the entry path, steps to try it, and recommended flow. Stop at prototype review and leave Git operations to me.
```

</details>

**Planning, implementation, and debugging**

| Skill | When to use | Notes |
| --- | --- | --- |
| [`brainstorming`][brainstorming] (external) | Clarify requirements, rules, and acceptance criteria. | [Included with Superpowers][superpowers-install] |
| [`architect`][architect] (external) | Design complex features that span modules. Trace existing business rules and how callers will use the feature before defining types, interfaces, and module responsibilities. | [Included with pstack][pstack-install] |
| [`writing-plans`][writing-plans] (external) | Break an agreed design into tasks with file paths, verification commands, and expected results. | [Included with Superpowers][superpowers-install] |
| [`executing-plans`][executing-plans] (external) | Carry out a plan and check the result in the current session. | [Included with Superpowers][superpowers-install] |
| [`subagent-driven-development`][subagent-driven-development] (external) | Delegate and review individual tasks when subagents are supported and authorized. | [Included with Superpowers][superpowers-install] |
| [`fe-ai-engineer`][fe-ai-engineer] | Reference for components, responsive layouts, APIs, async state, and verification. | This repository |
| [`systematic-debugging`][systematic-debugging] (external) | Reproduce a failure, follow the evidence, and identify the cause. | [Included with Superpowers][superpowers-install] |
| [`test-driven-development`][test-driven-development] (external) | Write a failing test for automatable behavior, then implement and refactor. | [Included with Superpowers][superpowers-install] |
| [Spec Kit][spec-kit] (external) | Start a spec-driven workflow by describing the feature with `/speckit-specify`. | [Setup][spec-kit] |

**UI design and verification**

| Skill | When to use | Notes |
| --- | --- | --- |
| [`oil-ui`][oil-ui] (external) | Explore and compare design directions for admin interfaces, dashboards, and other UI. | [Setup][oil-ui] |
| [`ui-ux-pro-max`][ui-ux-pro-max] (external) | Look up color, typography, interaction, and accessibility guidance when developing a design system. | [Setup][ui-ux-pro-max] |
| [`impeccable`][impeccable] (external) | Use `critique` to review the experience and `audit` to check responsive layouts and accessibility. | [Install][impeccable-install], then run `$impeccable init` in Codex |
| [`agent-browser`][agent-browser] (external) | Exercise interactions, inspect outcomes, and capture screenshots in a real browser. | [Requires the CLI and browser][agent-browser-install] |

**Agent collaboration and documentation**

| Skill | When to use | Notes |
| --- | --- | --- |
| [`harness`][harness] | Document project architecture, engineering conventions, and verification rules for agents. | This repository |
| [`handoff`][handoff] (external) | Summarize the current session in a handoff document so another agent can continue. | [Install individually][mattpocock-skills] |
| [`beautify-github-readme`][beautify-github-readme] (external) | Reorganize a GitHub README or generate standalone SVG headers, flowcharts, and badges. | [Setup][beautify-github-readme] |

**Practices from the community**

| Problem | Practice to reuse |
| --- | --- |
| A business rule is still unsettled | Build a disposable prototype with test data to answer one question, then record the decision in the spec. [Matt Pocock · `prototype`][prototype] |
| The plan leaves the next implementer guessing how to verify it | Give each task the files to change, the verification command, and the expected result. [Superpowers · `writing-plans`][writing-plans] |
| The agent says “verified” without showing what it checked | Record steps, expected behavior, and actual behavior for each scenario. Include reproduction steps and screenshots for failures, then rerun the same scenario after the fix. [gstack · QA][gstack-qa] |

<details>
<summary><strong>Usage guide</strong></summary>

> Scenario 1: Bulk approval in an admin dashboard

```text
Goal: Add bulk approval to an existing admin dashboard. Check API rules for permissions and eligible records.

Implementation:
  Use $brainstorming to settle cross-page selection and partial failure behavior.
  Once agreed, break down the work with $writing-plans and carry it out with $executing-plans.
  Refer to $fe-ai-engineer and reuse the existing table, permission checks, and API.

Verification:
  Use $agent-browser to check missing permissions, duplicate-submit prevention, and partial failure.
  Show the reason for each failure. Retry only failed records that are still eligible.
```

> Scenario 2: A product homepage for a company website

```text
Goal: Help visitors understand what the product solves and find the demo request on the first screen.

Implementation:
  Use $oil-ui to compare two homepage directions using the existing brand assets.
  After approval, refer to $fe-ai-engineer and reuse the site's navigation and demo request form.

Verification:
  Use $agent-browser to check the primary action at desktop and mobile widths.
  With local test data, exercise form validation, successful submission, and retry after a server error.
```

> Scenario 3: Shareable search results for a travel site

```text
Goal: Let travelers share search results with the destination, travel dates, and party size intact.

Implementation:
  Refer to $fe-ai-engineer and reuse the existing routing and query logic to store filters in the URL.
  Reset to page one when filters change. Follow the site's existing rules for invalid dates.

Verification:
  Use $agent-browser to test opening a shared link, refreshing, and going back from a detail page.
  Check that the controls, page number, and results match the current URL.
```

> Scenario 4: Fix stale search results on a food discovery site

```text
Issue: When a user switches from Sichuan to Cantonese, a slow Sichuan response sometimes replaces the newer results.

Implementation:
  Use $systematic-debugging to control response order with existing mocks and identify the cause.
  Use $test-driven-development to write a failing regression test before fixing the bug.

Verification:
  After the older response arrives, the results and total still match the selected cuisine.
  Loading stays accurate while the current request is pending, and a failed request can be retried.
```

> Scenario 5: Improve file uploads in a web app

```text
Issue: When one file in a batch fails, users cannot tell which uploads succeeded or which to retry.

Implementation:
  Use $impeccable critique to review per-file status, error messages, and keyboard access.
  After approval, reuse the existing upload API and show progress and results for each file.

Verification:
  Use $agent-browser to simulate three successful uploads and one failure.
  Check that successful uploads remain, the failed file can be retried alone, and retry is keyboard-accessible.
```

</details>

[agent-browser]: https://skills.sh/vercel-labs/agent-browser/agent-browser
[agent-browser-install]: https://github.com/vercel-labs/agent-browser#installation
[architect]: https://github.com/poteto/plugins/blob/main/pstack/skills/architect/SKILL.md
[beautify-github-readme]: https://github.com/oil-oil/beautify-github-readme
[brainstorming]: https://github.com/obra/superpowers/tree/main/skills/brainstorming
[executing-plans]: https://github.com/obra/superpowers/tree/main/skills/executing-plans
[fe-ai-engineer]: skills/fe-ai-engineer/SKILL.md
[gstack-qa]: https://github.com/garrytan/gstack/blob/main/qa/SKILL.md
[handoff]: https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md
[harness]: skills/harness/SKILL.md
[impeccable]: https://github.com/pbakaus/impeccable
[impeccable-install]: https://github.com/pbakaus/impeccable#installation
[mattpocock-skills]: https://github.com/mattpocock/skills
[oil-ui]: https://github.com/oil-oil/oil-ui
[prototype]: https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md
[pstack-install]: https://github.com/poteto/plugins/blob/main/pstack/README.md#install
[pstack-poteto-mode]: https://github.com/poteto/plugins/tree/main/pstack/skills/poteto-mode
[pstack-prototype]: https://github.com/poteto/plugins/blob/main/pstack/skills/poteto-mode/playbooks/prototype.md
[spec-kit]: https://github.com/github/spec-kit
[subagent-driven-development]: https://github.com/obra/superpowers/tree/main/skills/subagent-driven-development
[superpowers-install]: https://github.com/obra/superpowers#installation
[systematic-debugging]: https://github.com/obra/superpowers/tree/main/skills/systematic-debugging
[test-driven-development]: https://github.com/obra/superpowers/tree/main/skills/test-driven-development
[ui-ux-pro-max]: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
[writing-plans]: https://github.com/obra/superpowers/tree/main/skills/writing-plans

## MCP Servers

| Server | Purpose |
| --- | --- |
| [`mcp-server-moonvy`](https://github.com/louhaojie99/mcp-server-moonvy) | Read Moonvy design files and provide design data to AI models. |

## Engineering Practices

| Area | Tools | Purpose |
| --- | --- | --- |
| Monorepos | [pnpm Workspace](https://pnpm.io/workspaces), [Turborepo](https://turborepo.dev/) | Manage apps and build tasks |
| Lint | [Oxlint](https://oxc.rs/docs/guide/usage/linter), [Biome](https://biomejs.dev/linter/) | Code checks and quality |
| Formatting | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Consistent code style |
| Git conventions | [Conventional Commits](https://www.conventionalcommits.org/), [commitlint](https://commitlint.js.org/), [Husky](https://typicode.github.io/husky/) | Commit conventions and validation |
| UI and styling | [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/) | Reusable UI and responsive layouts |
| Routing and state | [React Router](https://reactrouter.com/), [Zustand](https://zustand.docs.pmnd.rs/) | Routing, data loading, and state |
| i18n | [react-i18next](https://github.com/i18next/react-i18next), [React Intl](https://github.com/formatjs/formatjs/tree/main/packages/react-intl) | Translation and localization |
| Browser verification | [Playwright](https://playwright.dev/) | Interactions, screenshots, and viewport tests |

## AI

| Tool or platform | Purpose |
| --- | --- |
| [Codex](https://openai.com/codex/), [Claude Code](https://code.claude.com/) | AI coding agents |
| [Skills CLI](https://github.com/vercel-labs/skills) | Install and manage skills |
| [OpenAI](https://www.openai.com/) | GPT models and AI development |
| [Doubao](https://www.doubao.com/chat/), [Volcengine](https://www.volcengine.com/) | AI assistant and model services |
| [Qwen](https://tongyi.aliyun.com/), [Alibaba Cloud Model Studio](https://help.aliyun.com/zh/model-studio/getting-started/what-is-model-studio) | AI assistant and model services |
| [AI Tools](https://ai-bot.cn/) | AI tool directory |

## Developer Tools

**Diagrams and Screen Recording**

| Tool | Purpose |
| --- | --- |
| [Excalidraw](https://excalidraw.com/) | Architecture diagrams and flowcharts |
| [Kap](https://getkap.co/) | macOS screen recording |
| [ScreenToGif](https://www.screentogif.com/) | Windows recording and GIF editing |

**Wallpapers**

| Website | Purpose |
| --- | --- |
| [Minimalistic Wallpaper Collection](https://minimalistic-wallpaper.demolab.com/) | Browse and download minimalist wallpapers |

**Files and Software**

| Tool | Purpose |
| --- | --- |
| [Internet Download Manager](https://www.internetdownloadmanager.com/) · [IDM Activation Script](https://github.com/lstprjct/IDM-Activation-Script) | Windows download management |
| [MacWK](https://macwk.cn/) | macOS software resources |
| [CloudConvert](https://cloudconvert.com/) | File conversion |

**Browser Tools**

| Tool | Purpose |
| --- | --- |
| [Chrome Extensions Directory](https://chrome.zzzmh.cn/) | Browser extensions |
| [Greasy Fork](https://greasyfork.org/zh-CN/) | User scripts |

**VPNs**

| Site | Note |
| --- | --- |
| [魔戒](https://47.242.128.61:8000/register?aff=wZg7Jstv) | Recommended |
| [豆豆豆奶](https://dounai.pro/auth/register?code=Mmpc7iMFDuzOxNPcrr7zJHWqUOlsoAXp) | Recommended |
| [米乐互联](https://mi.le.mileyun-cloud.com/index.php#/register?code=5JRgBKNl) | — |
| [一元机场](https://vgvg.vg#/register?code=lOaK8ewf) | Recommended |

## Learning Resources

**Programming and engineering**

| Resource | Purpose |
| --- | --- |
| [TypeScript Documentation](https://www.typescriptlang.org/) | Language and type system |
| [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/type-system) | Advanced type system |
| [TypeScript Handbook (Chinese)](https://www.patrickzhong.com/TypeScript/PREFACE.html) | Practical guide |
| [Node.js Documentation](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) | Server-side development |
| [Node.js in Seven Days (Chinese)](https://nqdeng.github.io/7-days-nodejs/#1) | Node.js fundamentals |
| [Git Commit Guidelines (Chinese)](https://zhuanlan.zhihu.com/p/182553920) | Commit conventions |
| [Java Knowledge Base](https://pdai.tech/) | Backend development and architecture |
| [Developer Life (Chinese)](https://www.dev-life.site/) | Developer growth |

**Engineering examples**

| Resource | Purpose |
| --- | --- |
| [AntV X6](https://github.com/antvis/X6) | Graph editing engine |

**Interview preparation**

| Resource | Purpose |
| --- | --- |
| [Mianshipai](https://www.mianshipai.com/) | Frontend interview practice |
| [Mianshiya](https://www.mianshiya.com/) | Technical interview preparation |

## License

Original content is available under the [MIT License](LICENSE). Third-party content retains its respective license.
