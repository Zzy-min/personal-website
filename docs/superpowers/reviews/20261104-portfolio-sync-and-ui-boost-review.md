# 个人网站内容同步与 UI 升维代码审查报告 (2026-11-04)

- **审查范围**: `nextjs/`（首页 `/`、项目长页 `/projects`、案例详情页 `/projects/[slug]`、项目内容模型 `lib/content/`、静态导出与线上部署 `https://qling.it.com/`）
- **关联规范**: `docs/superpowers/specs/20261104-portfolio-sync-and-ui-boost-spec.md`
- **关联计划**: `docs/superpowers/plans/20261104-portfolio-sync-and-ui-boost-plan.md`

---

## 1. 审查发现的问题（Root Cause 分析）

1. **项目详情页 (`/projects/[slug]`) 章节序号跳号缺陷**
   - **输入**: 访问 `/projects/voling/`、`/projects/codex-router/`、`/projects/qling-crossborder-insight/` 或 `/projects/studyloop/`。
   - **预期**: 页面左侧 `.case-label` 章节编号严格按 `01, 02, 03...` 连续递增。
   - **实际**:
     - `/projects/voling/` 与 `/projects/codex-router/` 在 `08 / 验证证据` 后直接跳到 `10 / 继续验证`（缺失 `09`）。
     - `/projects/qling-crossborder-insight/` 与 `/projects/studyloop/` 章节编号跳变为 `01 -> 02 -> 03 -> 04 -> 06 -> 08 -> 10`（连续跳过 `05`、`07`、`09`）。
   - **根因**: `nextjs/app/projects/[slug]/page.tsx` 对 `<CaseSection>` 硬编码了 `index="01"` 至 `index="10"`，但 `05`（`architecture`）、`07`（`challenges`）、`09`（`screenshots`）均为条件渲染区块；同时 `recent-projects.ts` 中 `qling-crossborder-insight` 与 `studyloop` 未补充 `challenges`（一次真实问题与修复）。

2. **首页 (`/`) 第二顺位核心代表作 `02 轻灵 Qling CLI` 渲染了旧终端截图而非架构图**
   - **输入**: 打开首页 `/` 的精选项目主推区（`01 Voling 日记`、`02 轻灵 Qling CLI`、`03 codex-router`）。
   - **预期**: 依据设计规范 3.1 节与前序报告声明，前三项核心代表作应统一展示暖纸深绿风格的 `1200×520` 系统架构图（`/projects/<slug>/architecture.svg`）。
   - **实际**: `01 Voling 日记` 与 `03 codex-router` 展示了各自的 `architecture.svg`，唯独 `02 轻灵 Qling CLI` 展示了深色 `1200×680` 的 `/projects/qling/verification.svg`，在 `aspect-[16/7]` 暖纸容器内出现明显黑块与左右留白割裂。
   - **根因**: `nextjs/app/page.tsx` 中 `previewSrc` 计算顺序写成了 `project.screenshots?.[0]?.src ?? project.architecture?.image`，导致定义了 `screenshots` 的 `qling` 优先命中了 `verification.svg`，覆盖了新绘制的 `/projects/qling/architecture.svg`。

3. **项目长页 (`/projects`) 精选案例卡缺失规范要求的架构/视觉预览**
   - **输入**: 打开 `/projects` 浏览 `#01`–`#06` 精选项目卡片。
   - **预期**: 设计规范 3.2 节明确要求“在每个案例卡片上提供清晰的问题/结果对比与系统架构/截图预览”。
   - **实际**: `nextjs/app/projects/page.tsx` 的精选卡片仅渲染了纯文本与徽章，未渲染 `architecture` 或 `screenshots` 视觉预览。
   - **根因**: 实现 `nextjs/app/projects/page.tsx` 时遗漏了图片预览区块。

4. **`轻灵 Qling CLI` 成果文案存在裸露的 Markdown 反引号**
   - **输入**: 查看 `/`、`/projects/`、`/projects/qling/` 中 `轻灵 Qling CLI` 的 `outcome`（成果 / 结果与价值）。
   - **预期**: 纯文本段落内无未解析的 Markdown 符号。
   - **实际**: 页面直接渲染出字面量反引号 `` `winget install Zzy-min.qling` ``。
   - **根因**: `nextjs/lib/content/source.ts` 第 197 行在纯文本字段 `outcome` 中使用了反引号，而 JSX `<p>{project.outcome}</p>` 不会解析 Markdown。

---

## 2. 本轮修复内容

1. **[page.tsx](file:///C:/Users/Lenovo/personal-website/nextjs/app/projects/%5Bslug%5D/page.tsx)**: 引入动态递增计数器 `nextSectionIndex()` 替代硬编码的 `"01".."10"`，确保任意项目详情页无论条件区块是否显示，章节序号始终严格连续。
2. **[recent-projects.ts](file:///C:/Users/Lenovo/personal-website/nextjs/lib/content/recent-projects.ts)**: 为 `qling-crossborder-insight`（引用契约校验拦截幻觉）与 `studyloop`（Android 离线 SQLite 事务与 RevenueCat 权益同步）补齐真实的 `challenges`（问题 → 排查 → 修复 → 结果），使全部 6 个精选代表作均具备完整工程排障链路。
3. **[page.tsx](file:///C:/Users/Lenovo/personal-website/nextjs/app/page.tsx)**: 将首页主推项目预览图优先级调整为 `project.architecture?.image ?? project.screenshots?.[0]?.src`，使 `01 Voling 日记`、`02 轻灵 Qling CLI`、`03 codex-router` 统一呈现 `1200×520` 暖纸架构图。
4. **[page.tsx](file:///C:/Users/Lenovo/personal-website/nextjs/app/projects/page.tsx)**: 在 `/projects` 精选案例卡中补齐 `project.architecture?.image ?? project.screenshots?.[0]?.src` 架构/运行预览图。
5. **[source.ts](file:///C:/Users/Lenovo/personal-website/nextjs/lib/content/source.ts)**: 移除 `qling.outcome` 中的裸反引号。
6. **[homepage-redesign.test.tsx](file:///C:/Users/Lenovo/personal-website/nextjs/tests/homepage-redesign.test.tsx)、[content-pages-redesign.test.tsx](file:///C:/Users/Lenovo/personal-website/nextjs/tests/content-pages-redesign.test.tsx)、[content-model.test.ts](file:///C:/Users/Lenovo/personal-website/nextjs/tests/content-model.test.ts)**: 新增针对详情页章节连续编号、首页前三主推项目架构图一致性、全部 6 个代表作 `challenges` 完整性及无裸反引号的回归测试。
