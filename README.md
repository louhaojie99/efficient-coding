<h1 align="center">Efficient Coding</h1>

<p align="center">AI 编程技能、工程规范与效率工具。</p>

<p align="center"><img src="https://gw.alipayobjects.com/zos/antfincdn/R8sN%24GNdh6/language.svg" width="18" alt=""> 中文 · <a href="README.en.md">English</a></p>

<p align="center">
  <a href="#开源项目">开源项目</a> ·
  <a href="#skills">Skills</a> ·
  <a href="#mcp-servers">MCP</a> ·
  <a href="#工程规范">工程规范</a> ·
  <a href="#ai">AI</a> ·
  <a href="#开发工具">开发工具</a> ·
  <a href="#学习资源">学习资源</a>
</p>

## 开源项目

| 项目 | 简介 |
| --- | --- |
| [`pro-components`](https://github.com/louhaojie99/pro-components) | 基于 Ant Design 的增强型 React 通用组件库。 |
| [`shadcn-react-admin`](https://github.com/louhaojie99/shadcn-react-admin) | 基于 React、TypeScript、Vite 和 shadcn/ui 的后台管理模板。 |

## Skills

安装本仓库的 Skill 使用 `npx skills add louhaojie99/efficient-coding --skill <name>`，加 `-g` 全局安装。

**原型设计**

| Skill | 什么时候用 | Codex 调用 |
| --- | --- | --- |
| [`prototype`][prototype]（外部） | 老板想做一个新产品，比如运动场馆预约平台。先把想法整理成一页 PRD，再做出用户端和场馆后台的核心流程供评审。 | `$prototype` |
| [`poteto-mode`][pstack-poteto-mode]（外部） | 已有需求资料，交互还有两个方向。比如先选场馆还是先选时间，用 [Prototype 流程][pstack-prototype] 做两版，试完再决定。 | `$poteto-mode` |

<details>
<summary><strong>使用指北</strong></summary>

> 场景一：把老板的产品想法做成 PRD 和原型

先在项目终端安装 `prototype`。跨项目使用时加 `-g`。

```bash
npx skills@latest add mattpocock/skills --skill prototype -a codex
```

```text
目标　老板想做一个运动场馆预约平台，用户在线订场，场馆方在后台管理时段和预约。

实施　先把产品想法整理成一页 PRD 草稿，写清目标用户、首版范围、核心流程和待确认的业务规则。
　　　用 $prototype 和模拟数据做出用户端的订场流程与场馆后台的预约管理。

验收　用户能选时段并提交预约，场馆方能看到预约并更新状态。
　　　交付 PRD 草稿和可点击原型供评审，标出暂用的业务规则。Git 操作由我处理。
```

> 场景二：对比两套预约流程

先在项目终端安装 `poteto-mode`。跨项目使用时加 `-g`。

```bash
npx skills@latest add https://github.com/poteto/plugins/tree/main/pstack/skills/poteto-mode \
  --skill poteto-mode -a codex
```

```text
目标　根据需求资料，对比「先选场馆」和「先选时间」两套预约流程。
资料　[粘贴 Vibe Coding 对话、在线文档链接（钉钉、飞书、Google Docs 等）或 Markdown 文件路径]

实施　用 $poteto-mode 的 playbooks/prototype.md 在独立目录做两套可切换的预约流程，共用一组模拟数据。读不到资料就请我提供副本。
　　　用 HTML、本地预编译的 Tailwind CSS、原生 JavaScript 和内联 SVG。将 CSS 下载到本地并用相对路径引入。禁用框架、npm、构建工具和 CDN。

验收　双击 index.html 即可打开。分别走通预约成功和时段不可用的流程，确认控制台无报错。
　　　给出原型入口、操作步骤和推荐方案。做到原型评审为止，Git 操作由我处理。
```

</details>

**规划、实现与排障**

| Skill | 什么时候用 | 备注 |
| --- | --- | --- |
| [`brainstorming`][brainstorming]（外部） | 梳理尚未明确的需求、规则和验收标准。 | [随 Superpowers 安装][superpowers-install] |
| [`architect`][architect]（外部） | 设计跨模块的复杂功能时，先梳理现有业务规则和调用方用法，再确定类型、接口和模块职责。 | [随 pstack 安装][pstack-install] |
| [`writing-plans`][writing-plans]（外部） | 把方案拆成任务，写明改哪些文件、怎么验证和什么结果算通过。 | [随 Superpowers 安装][superpowers-install] |
| [`executing-plans`][executing-plans]（外部） | 在当前会话按计划执行并检查结果。 | [随 Superpowers 安装][superpowers-install] |
| [`subagent-driven-development`][subagent-driven-development]（外部） | 支持且允许子 Agent 时，按任务委派并逐项评审。 | [随 Superpowers 安装][superpowers-install] |
| [`fe-ai-engineer`][fe-ai-engineer] | 实现时参考组件、响应式布局、接口、异步状态和验收经验。 | 本仓库 |
| [`systematic-debugging`][systematic-debugging]（外部） | 复现异常、追踪证据并定位根因。 | [随 Superpowers 安装][superpowers-install] |
| [`test-driven-development`][test-driven-development]（外部） | 为可自动化的行为先写失败用例，再实现和重构。 | [随 Superpowers 安装][superpowers-install] |
| [Spec Kit][spec-kit]（外部） | 采用规格驱动流程时，用 `/speckit-specify` 开始写需求。 | [安装说明][spec-kit] |

**界面设计与验收**

| Skill | 什么时候用 | 备注 |
| --- | --- | --- |
| [`oil-ui`][oil-ui]（外部） | 探索和对比管理后台、仪表盘等界面的设计方向。 | [安装说明][oil-ui-install] |
| [`ui-ux-pro-max`][ui-ux-pro-max]（外部） | 查阅配色、排版、交互和无障碍建议，制定设计系统。 | [安装说明][ui-ux-pro-max] |
| [`impeccable`][impeccable]（外部） | 用 `critique` 评审体验，用 `audit` 检查响应式布局和无障碍。 | [安装][impeccable-install]后在 Codex 运行 `$impeccable init` |
| [`agent-browser`][agent-browser]（外部） | 用真实浏览器走查交互、检查结果和截图。 | [另需安装 CLI 和浏览器][agent-browser-install] |

**工程协作与文档**

| Skill | 什么时候用 | 备注 |
| --- | --- | --- |
| [`harness`][harness] | 为 Agent 整理项目架构、工程约定和验证规则。 | 本仓库 |
| [`handoff`][handoff]（外部） | 把当前会话整理成一份交接文档，供另一个 Agent 接着做。 | [选装说明][mattpocock-skills] |
| [`beautify-github-readme`][beautify-github-readme]（外部） | 重排 GitHub README，或单独生成 SVG 首图、流程图及徽章。 | [安装说明][beautify-github-readme] |

**从社区借用的做法**

| 遇到什么问题 | 可以直接用的做法 |
| --- | --- |
| 业务规则还拿不准 | 用假数据做一个只回答当前问题的临时原型，确认后把结论写进规格。[Matt Pocock · `prototype`][prototype] |
| 计划写了，但接手的人不知道怎么验 | 每个任务写清改动文件、验证命令和预期结果。接手的人可以直接照着做并判断是否通过。[Superpowers · `writing-plans`][writing-plans] |
| Agent 说「验收通过」，复查时不知道它测了什么 | 按场景记录操作步骤、预期和实际结果，失败时附复现步骤和截图。修复后重跑同一场景。[gstack · QA][gstack-qa] |

<details>
<summary><strong>使用指北</strong></summary>

> 场景一：管理后台批量审核

```text
目标　在现有管理后台新增批量审核。核对操作权限和记录状态的接口约束。

实施　用 $brainstorming 确认跨页勾选和部分失败规则。
　　　方案确认后用 $writing-plans 拆分任务，再用 $executing-plans 执行。
　　　参考 $fe-ai-engineer，复用现有表格、权限判断和 API。

验收　用 $agent-browser 验证无权限、重复提交和部分失败。
　　　部分失败时逐条显示原因，重试只提交仍可审核的失败项。
```

> 场景二：企业官网的产品首页

```text
目标　让访客在首屏看懂产品能解决什么问题，并找到「预约演示」。

实施　用 $oil-ui 基于现有品牌素材对比两个首屏方案。
　　　方向确认后参考 $fe-ai-engineer 实现，复用站点导航和预约表单。

验收　用 $agent-browser 在桌面和手机尺寸检查主入口。
　　　用本地测试数据走查表单校验、提交成功和服务异常后的重试。
```

> 场景三：旅行网站的搜索结果分享

```text
目标　让用户把带目的地、日期和人数的搜索结果分享给同行者。

实施　参考 $fe-ai-engineer，复用现有路由和查询逻辑，将筛选条件写入 URL。
　　　搜索条件变化时回到第一页。无效日期用站点现有规则提示或回退。

验收　用 $agent-browser 检查新标签打开、刷新和从详情页后退。
　　　确认筛选控件、页码和结果都与当前 URL 一致。
```

> 场景四：修复美食网站的搜索乱序

```text
现象　快速从「川菜」切到「粤菜」时，较慢的川菜请求有时会覆盖粤菜结果。

实施　用 $systematic-debugging 在现有 mock 中固定响应顺序并定位问题。
　　　用 $test-driven-development 先写一个会失败的回归用例，再修复。

验收　旧请求返回后，列表和总数仍对应当前菜系。
　　　新请求完成前加载状态保持正确，失败时也能结束加载并重试。
```

> 场景五：优化 Web 应用的文件上传

```text
现象　用户批量上传附件时，一项失败后不清楚哪些已成功、哪些需要重试。

实施　用 $impeccable critique 评审列表状态、错误提示和键盘操作。
　　　确认方案后沿用现有上传接口，为文件分别显示进度和结果。

验收　用 $agent-browser 模拟三项成功、一项失败。
　　　确认失败项可以单独重试，成功项保留，键盘可以到达重试操作。
```

</details>

[agent-browser]: https://skills.sh/vercel-labs/agent-browser/agent-browser
[agent-browser-install]: https://github.com/vercel-labs/agent-browser#installation
[architect]: https://github.com/poteto/plugins/blob/main/pstack/skills/architect/SKILL.md
[beautify-github-readme]: https://github.com/oil-oil/beautify-github-readme/blob/main/README.zh-CN.md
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
[oil-ui-install]: https://github.com/oil-oil/oil-ui/blob/main/README.zh-CN.md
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

| 服务 | 用途 |
| --- | --- |
| [`mcp-server-moonvy`](https://github.com/louhaojie99/mcp-server-moonvy) | 读取 Moonvy 设计稿，为 AI 模型提供设计数据。 |

## 工程规范

| 领域 | 推荐方案 | 用途 |
| --- | --- | --- |
| Monorepo | [pnpm Workspace](https://pnpm.io/workspaces)、[Turborepo](https://turborepo.dev/) | 多应用与构建任务管理 |
| 代码检查 | [Oxlint](https://oxc.rs/docs/guide/usage/linter)、[Biome](https://biomejs.dev/linter/) | Lint 与代码质量 |
| 格式化 | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) | 统一代码风格 |
| Git 规范 | [Conventional Commits](https://www.conventionalcommits.org/zh-hans/v1.0.0/)、[commitlint](https://commitlint.js.org/)、[Husky](https://typicode.github.io/husky/) | 提交规范与自动校验 |
| UI 与样式 | [Tailwind CSS](https://tailwindcss.com/)、[shadcn/ui](https://ui.shadcn.com/)、[Radix UI](https://www.radix-ui.com/) | 组件复用与响应式布局 |
| 路由与状态 | [React Router](https://reactrouter.com/)、[Zustand](https://zustand.docs.pmnd.rs/) | 路由、数据加载与共享状态 |
| 国际化 | [react-i18next](https://github.com/i18next/react-i18next)、[React Intl](https://github.com/formatjs/formatjs/tree/main/packages/react-intl) | 多语言与本地化 |
| 浏览器验收 | [Playwright](https://playwright.dev/) | 交互、截图与多视口测试 |

## AI

| 工具或平台 | 用途 |
| --- | --- |
| [Codex](https://openai.com/codex/)、[Claude Code](https://code.claude.com/) | AI 编程 Agent |
| [Skills CLI](https://github.com/vercel-labs/skills) | 安装与管理 Skills |
| [OpenAI](https://www.openai.com/) | GPT 模型与 AI 应用开发 |
| [豆包](https://www.doubao.com/chat/)、[火山引擎](https://www.volcengine.com/) | AI 助手与模型服务 |
| [通义千问](https://tongyi.aliyun.com/)、[阿里云百炼](https://help.aliyun.com/zh/model-studio/getting-started/what-is-model-studio) | AI 助手与模型服务 |
| [AI 工具集](https://ai-bot.cn/) | AI 工具导航 |

## 开发工具

**图形与录屏**

| 工具 | 用途 |
| --- | --- |
| [Excalidraw](https://excalidraw.com/) | 架构图与流程图 |
| [Kap](https://getkap.co/) | macOS 录屏 |
| [ScreenToGif](https://www.screentogif.com/) | Windows 录屏与 GIF |
| [ReMynd MCP](https://github.com/move37-com/remynd-mcp) | 为你的 Mac 和 AI Agent 打造的本地照相记忆桌面应用。 |

**壁纸**

| 网站 | 用途 |
| --- | --- |
| [Minimalistic Wallpaper Collection](https://minimalistic-wallpaper.demolab.com/) | 浏览和下载极简风格壁纸 |

**文件与软件**

| 工具 | 用途 |
| --- | --- |
| [Internet Download Manager](https://www.internetdownloadmanager.com/) · [IDM 激活脚本](https://github.com/lstprjct/IDM-Activation-Script) | Windows 下载管理 |
| [Mac 软件工具库](https://macwk.cn/) | macOS 软件资源 |
| [CloudConvert](https://cloudconvert.com/) | 文件格式转换 |

**浏览器工具**

| 工具 | 用途 |
| --- | --- |
| [Chrome 极简插件](https://chrome.zzzmh.cn/) | 浏览器插件 |
| [Greasy Fork](https://greasyfork.org/zh-CN/) | 用户脚本 |

**VPNs**

| VPN | 备注 |
| --- | --- |
| [魔戒](https://47.242.128.61:8000/register?aff=wZg7Jstv) | 推荐 |
| [豆豆豆奶](https://dounai.pro/auth/register?code=Mmpc7iMFDuzOxNPcrr7zJHWqUOlsoAXp) | 推荐 |
| [米乐互联](https://mi.le.mileyun-cloud.com/index.php#/register?code=5JRgBKNl) | — |
| [一元机场](https://vgvg.vg#/register?code=lOaK8ewf) | 推荐 |

## 学习资源

**编程与工程**

| 资源 | 说明 |
| --- | --- |
| [TypeScript 官方文档](https://www.typescriptlang.org/) | 语言与类型系统 |
| [深入探究 TypeScript](https://basarat.gitbook.io/typescript/type-system) | 类型系统进阶 |
| [TypeScript 使用指南手册](https://www.patrickzhong.com/TypeScript/PREFACE.html) | 实践指南 |
| [Node.js 官方文档](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) | 服务端开发入门 |
| [七天学会 NodeJS](https://nqdeng.github.io/7-days-nodejs/#1) | Node.js 基础 |
| [如何规范你的 git commit？](https://zhuanlan.zhihu.com/p/182553920) | 提交规范实践 |
| [Java 全栈知识体系](https://pdai.tech/) | 后端与架构 |
| [如何成为一名自洽的程序员](https://www.dev-life.site/) | 程序员成长 |

**工程案例**

| 资源 | 说明 |
| --- | --- |
| [AntV X6](https://github.com/antvis/X6) | 图编辑引擎 |

**面试准备**

| 资源 | 说明 |
| --- | --- |
| [前端面试派](https://www.mianshipai.com/) | 前端刷题 |
| [面试鸭](https://www.mianshiya.com/) | 技术面试 |

## License

原创内容采用 [MIT License](LICENSE)，第三方内容遵循各自的许可证。
