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

| Skill | 什么时候用 | 使用示例 |
| --- | --- | --- |
| [`fe-ai-engineer`](skills/fe-ai-engineer/SKILL.md) | 前端开发、重构、响应式布局、接口联调与验收。 | `$fe-ai-engineer` 实现响应式首页。 |
| [`harness`](skills/harness/SKILL.md) | 提取代码库的工程知识、生成结构化上下文文档，让项目更适合 Agent 协作。 | `$harness` 提取当前项目的架构和工程约定，生成上下文文档。 |
| [`oil-ui`](https://github.com/oil-oil/oil-ui)（外部，开源） | 适合管理后台、仪表盘等界面的 UI/UX 设计与评审，支持多方向同屏对比、`DESIGN.md` 冲突检查和浏览器截图走查。 | `$oil-ui` 沿用现有组件库，优化用户管理页的筛选区、表格和批量操作布局。 |
| [`ui-ux-pro-max`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（外部） | UI/UX 设计与走查，涵盖设计系统、配色、排版、交互和无障碍。 | `$ui-ux-pro-max` 为 SaaS 仪表盘制定设计系统。 |
| [`brainstorming`](https://github.com/obra/superpowers/tree/main/skills/brainstorming)（外部） | 新功能或需求尚不明确时，先梳理需求并确定设计方案。 | `$brainstorming` 设计用户权限管理功能。 |
| [Spec Kit](https://github.com/github/spec-kit)（外部） | 需求驱动开发、方案规划与任务实施。 | 初始化后使用 `/speckit-specify` 描述需求。 |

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
