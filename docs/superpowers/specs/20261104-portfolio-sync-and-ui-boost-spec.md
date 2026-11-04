# 个人网站内容同步与 UI 升维设计规范 (2026-11)

- **目标站点**: `https://qling.it.com/` (`Zzy-min/personal-website`)
- **适用范围**: `nextjs/` 静态导出应用 (`output: 'export'`)、项目数据模型、首页与项目页/详情页 UI、静态资产与自动化测试

---

## 1. 成熟工程师作品集案例调研与设计提炼

在动手改造前，对当前主流且克制的工程师/技术创作者个人站点进行了对标调研：

1. **Paco Coursey (`paco.me`) & Rauno Freiberg (`rauno.me`) — 编辑部索引式排版（Editorial Index）**
   - **特点**: 摒弃平庸的 SaaS 三列等高卡片墙（Card Wall），采用高对比度衬线/无衬线字体混排、细线分割（Hairline Dividers）、等宽字体序号与精准留白。
   - **启发**: 保持站点现有的“纸张编辑部（Warm Paper Editorial）”基调（`#fafaf9` 暖白纸张底色 + 深墨色正文 + 森林绿 `#2f6047` / 琥珀金 `#b28a55` 局部点缀），与刚更新的 GitHub Profile Banner 视觉语言形成家族化统一。
2. **Lee Robinson (`leerob.io`) & Linear Engineering Case Studies — 证据与分发渠道前置（Evidence-First Signaling）**
   - **特点**: 招聘方与技术负责人在前 10 秒内只扫读三件事：**做成了什么（Outcome & Live/Package 渠道）**、**核心技术栈与难点（Architecture & Hard Problems）**、**个人真实贡献边界（Role & Ownership）**。
   - **启发**: 为代表作引入清晰的**三级优先级梯队标签（Priority Tier Badge）**与**可验证交付物徽章（Deliverable Pills）**，例如 `npm @qlingzzy/qling`、`WinGet 官方源`、`3.9k+★ 开源维护 / 25+ Commits`、`xiangqiarena.com 线上运行`。
3. **Brittany Chiang (`brittanychiang.com`) — 结构化职责与快速跳转（Scannable Hierarchy & Quick Jump）**
   - **特点**: 当代表作达到 6 个且涵盖独立产品、开源核心贡献、线上系统时，平铺列表容易造成视觉疲劳；通过顶部梯队导览锚点与详情页首尾相邻案例切换，能让评审者顺畅穿行于各个案例之间。

---

## 2. 内容同步与项目优先级规范

严格对齐用户最新要求与 GitHub Profile (`Zzy-min/Zzy-min` commit `5d5fc1e`)：

### 2.1 下线与清理规则
- **彻底移除 `qingqing`（轻青 / `https://github.com/Zzy-min/qingqing`）**：
  - 从 `nextjs/lib/content/source.ts` 的 `profile.intro`、`projects`、`timeline` 中完全移除。
  - 从 `nextjs/lib/content/summaries.ts` 的 `relatedProjectSlugs` 中移除 `"qingqing"`。
  - 更新 `nextjs/app/projects/layout.tsx` 与 `nextjs/public/og-card.svg` 中的描述文案，不再出现“轻青”。
  - 删除 `nextjs/public/projects/qingqing/` 静态目录，并在 `scripts/check-static-output.mjs` 中将 `qingqing` 加入禁止发布检查列表，防止残留。

### 2.2 三级项目优先级与排序（`featuredOrder: 1..6`）

| 排序 | 项目名称 | Slug | 梯队分类 (`tier`) | 仓库 / 线上链接 | 核心工程亮点与证据 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **Voling 日记** | `voling` | 第一梯队 · 核心代表作 | `Zzy-min/voonie` | AI 伴侣式情绪日记与深度复盘系统（Taro 微信小程序 + React 19 Web + FastAPI + SQLAlchemy）。会话并发锁、幂等写入、空响应优雅降级、长期记忆画像提取与全链路测试。 |
| **02** | **轻灵 Qling CLI** | `qling` | 第一梯队 · 核心代表作 | `Zzy-min/qling` · npm `@qlingzzy/qling` · WinGet `Zzy-min.qling` | 本地优先终端编码 Agent（TypeScript / Node.js）。已发布 npm 并合入微软官方 WinGet 源（PR #402294）。支持 MCP 网关工具白名单治理、Durable Missions 持久任务、Checkpoint/Resume 断点恢复与三层记忆系统。 |
| **03** | **codex-router** | `codex-router` | 第二梯队 · 重点参与开源维护 | `duolahypercho/codex-router` · 独立模块 `Zzy-min/antigravity-oauth-integration` | 外部模型接入 Codex CLI 本地路由网关（3.9k+ Stars 社区项目，核心贡献者 25+ Commits）。负责 Kimi / DeepSeek / Antigravity Cloud Code Assist 的 OAuth 2.0 PKCE 认证与并发 Session Lock、OpenAI 兼容请求到 `v1internal` SSE 流式协议重塑（并独立抽离为 `antigravity-oauth-integration`）、跨平台托盘 Control Center 与配置原子回滚。 |
| **04** | **轻·棋局 XiangqiArena** | `xiangqi-arena` | 第三梯队 · 线上系统与多端工程 | `Zzy-min/Chinese-chess` · `https://www.xiangqiarena.com/` | 三棋实时对战与 AI 复盘生产级 Web 平台（Java 11 + 原生 Undertow HTTP/WebSocket + PostgreSQL + Cloudflare Worker/Tunnel）。统一协调 Pikafish / Rapfi / KataGo 三大异构引擎进程池与 AI 异步任务队列。 |
| **05** | **Qling 出海智察** | `qling-crossborder-insight` | 第三梯队 · 线上系统与多端工程 | `Zzy-min/qling-crossborder-insight` | 证据优先的跨境电商多源情报分析工作台（React 19 + FastAPI + Electron + Playwright）。支持证据链引用契约校验（Citation Contract Validator）与 200 条黄金评测集回归门禁。 |
| **06** | **StudyLoop** | `studyloop` | 第三梯队 · 线上系统与多端工程 | `Zzy-min/studyloop` | 离线优先的拍照导入与间隔重复复习移动应用（Flutter + Dart + SQLite + RevenueCat，Shipaton Next Gen Award 参赛作品）。 |

### 2.3 项目档案（Archive）新增与同步
- 在非精选项目档案（`featured: false`）中新增 **`轻灵 Trade (qling-trade)`**（`https://github.com/Zzy-min/qling-trade`，FastAPI + Next.js + DuckDB，本地优先、规则驱动的 A 股与 ETF 信号分析及仓位模拟工作台）。
- 同步更新个人简介 `profile`（掌握语言更新为 `TypeScript · Java · Python · C`，技能标签更新为 `['TypeScript', 'Java', 'Python', 'C', 'AI Agent 开发', '调试与测试']`，首页指标 `掌握语言` 更新为 `4`）。
- 同步更新 `timeline`，补充 2026 年 10–11 月关于 `轻灵 Qling CLI` 合入微软官方 WinGet 源、参与维护 `codex-router` 并抽离 `antigravity-oauth-integration`、以及开源 `轻灵 Trade` 的工程记录。

---

## 3. UI 与交互升维设计

1. **首页 (`/` — `Hero.tsx` & `app/page.tsx`)**
   - **Hero 区域**:
     - 在标题与简介下方增设**工程方法论焦点标签条（Engineering Focus Strip）**：`Local-First 状态管理` · `可追溯证据与评测门禁` · `多模型路由与终端 Agent 工具链`。
     - 右侧 `ABOUT` 档案卡强化核心数据指标（博客文章 / 代表项目 6 / 掌握语言 4），并展示按梯队排布的代表作速览与技术栈。
   - **精选项目区 (`01 / PROJECTS`)**:
     - 从原本仅展示前 3 个项目升级为**完整呈现 6 个核心项目（按第一、第二、第三优先级排序）**：
       - **前 3 项（第一优先级 `Voling 日记`、`轻灵 Qling CLI` 与第二优先级 `codex-router`）**：采用高信息密度的主推编辑部横排大卡（含系统架构图/运行界面预览、梯队徽章、可验证分发渠道徽章、问题/结果对比、核心职责与直达链接）。
       - **后 3 项（第三优先级 `轻·棋局 XiangqiArena`、`Qling 出海智察`、`StudyLoop`）**：紧随其后采用紧凑型编辑部索引行（Index Row）呈现，既保证首页首屏优先突出 `Voling`、`Qling CLI`、`codex-router`，又让访客在首页即可完整按序浏览全部三大梯队代表作，避免卡片墙堆砌。
2. **项目页 (`/projects` — `app/projects/page.tsx`)**
   - 顶部增加**三大优先级梯队导览条（Priority Tier Quick-Jump）**，清晰标注：
     - `Tier 01 · 核心代表作`（Voling 日记 / 轻灵 Qling CLI）
     - `Tier 02 · 重点参与开源维护`（codex-router / antigravity-oauth-integration）
     - `Tier 03 · 线上系统与多端工程`（轻·棋局 XiangqiArena / Qling 出海智察 / StudyLoop）
   - 每个精选案例卡片增加 `tier` 徽章与 `deliverables` 交付物徽章（如 `WinGet: Zzy-min.qling`、`npm: @qlingzzy/qling`、`25+ Commits 核心贡献`、`xiangqiarena.com 线上运行`），并在每个案例卡片上提供清晰的问题/结果对比与系统架构/截图预览。
3. **项目详情页 (`/projects/[slug]` — `app/projects/[slug]/page.tsx`)**
   - 为 `voling` 与 `codex-router` 补充专属高清 SVG 架构图（`/projects/voling/architecture.svg` 与 `/projects/codex-router/architecture.svg`），与站点暖纸深绿配色一致。
   - 顶部增加面包屑与梯队标识，底部增加**上一篇 / 下一篇代表作无缝切换导航（Adjacent Case Navigation）**，提升深度阅读连贯性。
4. **响应式与无障碍验证**
   - 确保桌面端（1440px）与移动端（390px）零横向滚动（`scrollWidth <= clientWidth`），主次 CTA（`下载 PDF 简历` / `在线预览` / `查看案例`）首屏清晰可见。
