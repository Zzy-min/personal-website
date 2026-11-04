# 个人网站内容同步与 UI 升维实施计划 (2026-11)

对应规范文档：`docs/superpowers/specs/20261104-portfolio-sync-and-ui-boost-spec.md`

---

## 步骤 1：数据模型扩展与全站内容更新 (`nextjs/lib/`)
1. 在 `nextjs/lib/content/source.ts` 中扩展 `Project` 接口：
   - 新增可选字段 `tier?: string`（如 `"核心代表作"`、`"重点开源维护"`、`"线上与多端工程"`）
   - 新增可选字段 `deliverables?: string[]`（如 `["npm @qlingzzy/qling", "WinGet Zzy-min.qling"]`）
2. 更新 `profile` 与 `metrics`：
   - 移除 `intro` 中的 `轻青`，对齐最新代表作序列（`Voling 日记`、`轻灵 Qling CLI`、`codex-router`、`轻·棋局 XiangqiArena`、`Qling 出海智察`、`StudyLoop`）。
   - 更新 `skills` 为 `['TypeScript', 'Java', 'Python', 'C', 'AI Agent 开发', '调试与测试']`，`metrics` 中 `掌握语言` 更新为 `'4'`。
3. 重排并充实 `projects` 列表：
   - `featuredOrder: 1` -> `Voling 日记` (`slug: 'voling'`)
   - `featuredOrder: 2` -> `轻灵 Qling CLI` (`slug: 'qling'`)
   - `featuredOrder: 3` -> `codex-router` (`slug: 'codex-router'`)
   - `featuredOrder: 4` -> `轻·棋局 XiangqiArena` (`slug: 'xiangqi-arena'`)
   - `featuredOrder: 5` -> `Qling 出海智察` (`slug: 'qling-crossborder-insight'`)
   - `featuredOrder: 6` -> `StudyLoop` (`slug: 'studyloop'`)
   - 移除 `轻青 Qingqing` (`slug: 'qingqing'`)
   - 在非精选项目 (`featured: false`) 中新增 `轻灵 Trade (qling-trade)`。
4. 更新 `timeline` (`source.ts` & `recent-projects.ts`) 与 `summaries.ts`：
   - 移除 `轻青` 相关时间线与引用。
   - 新增 `轻灵 Qling CLI` 发布 npm / WinGet、`codex-router` 核心开源贡献与 `antigravity-oauth-integration` 抽离、`轻灵 Trade` 开源等里程碑记录（支持 `github.com/duolahypercho/` 与 `github.com/microsoft/winget-pkgs/` 证据链接）。

## 步骤 2：静态资产与架构图构建 (`nextjs/public/`)
1. 删除 `nextjs/public/projects/qingqing/architecture.svg`。
2. 新增 `nextjs/public/projects/voling/architecture.svg`（展示 Taro 小程序 / React 19 Web -> FastAPI 会话并发锁与幂等网关 -> LLM 情绪伴侣与长期画像提取 -> SQLAlchemy 持久化与降级兜底）。
3. 新增 `nextjs/public/projects/codex-router/architecture.svg`（展示 Codex CLI -> 本地路由与托盘 Control Center -> OAuth 2.0 PKCE + Session Lock -> OpenAI / Cloud Code Assist `v1internal` SSE 协议重塑）。
4. 更新 `nextjs/public/projects/qling/architecture.svg` 与 `nextjs/public/og-card.svg`、`nextjs/app/projects/layout.tsx`，彻底替换旧文案。

## 步骤 3：UI 组件与页面升维 (`nextjs/components/` & `nextjs/app/`)
1. `nextjs/components/features/Hero.tsx`：
   - 增加工程方法论标签条与更新后的右侧 `ABOUT` 概览卡（含核心梯队代表作速览）。
2. `nextjs/app/page.tsx`：
   - 升级 `01 / PROJECTS` 区块，顶部展示三大优先级梯队说明，前 3 个核心项目（`Voling 日记`、`轻灵 Qling CLI`、`codex-router`）以带架构/视觉预览的主推编辑部横排卡片呈现，第 4–6 个项目（`轻·棋局 XiangqiArena`、`Qling 出海智察`、`StudyLoop`）以紧凑型编辑部索引行（Index Rows）呈现。
3. `nextjs/app/projects/page.tsx`：
   - 增加梯队快速导览条（Tier Overview Bar）、项目卡片梯队徽章（`tier`）与交付物徽章（`deliverables`）。
4. `nextjs/app/projects/[slug]/page.tsx`：
   - 顶部增加返回项目列表与梯队徽章，底部增加上一篇/下一篇案例导航。

## 步骤 4：测试更新、静态构建校验与线上发布
1. 更新 `nextjs/lib/data.test.mjs`、`nextjs/tests/content-model.test.ts`、`nextjs/tests/seo-and-privacy.test.ts`、`nextjs/e2e/portfolio.spec.ts` 及 `nextjs/scripts/check-static-output.mjs`（加入 `qingqing` / `轻青` 禁用校验）。
2. 执行 `npm run lint`、`npm test`、`npm run build`、`npm run check:out` 与 Playwright 验证。
3. 将提交同步至 `C:\Users\Lenovo\personal-website` 并推送到 GitHub `origin`。
4. 将 `nextjs/out/` 部署至 `xiangqi-vps` (`/opt/sites/personal-website/releases/20261104-boost`)，切换 `current` 软链接并重建 `caddy` 容器，执行线上真实 HTTP 200 与内容验收。
