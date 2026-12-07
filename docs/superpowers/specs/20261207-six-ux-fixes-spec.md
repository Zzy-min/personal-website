# Spec: Fix 6 UX & Authenticity Regressions on qling.it.com

## Context
Addressing the 6 regressions identified against commit `189fc3f` of `Zzy-min/personal-website` (`https://qling.it.com/`), while keeping all shipped infrastructure (PNG OG card, `/resume.pdf` + `/resume-preview.jpg`, `favicon.ico`, `apple-touch-icon.png`, `/llms.txt`, `/rss.xml`, Google & Bing verification tags, Paper/Ink dark mode, and Caddy parent-directory mount).

## Requirements
1. **Zero-Second Contact (Hero & Header)**:
   - Hero renders an inline `HeroContactBar` below `.hero-actions` with one-click copy Gmail (`zzy19812007@gmail.com`) and external `GitHub ↗` / `CSDN ↗` links.
   - Header utility cluster permanently exposes a quick email-copy button (`zzy19812007@gmail.com`).
   - Bottom `ContactActions` uses dark-mode-safe semantic surface/border tokens.
2. **Purge AI-Generated Onsite Blog Posts & Restore Authentic CSDN Index**:
   - Delete `nextjs/content/posts/`, `generated-onsite-posts.ts`, `render-markdown.ts`, `summaries.ts`, `build-posts.mjs`, `CopyCodeEnhancer.tsx`, and `app/blog/[slug]/`.
   - Uninstall `gray-matter`, `marked`, `shiki`; simplify `dev`/`build` scripts in `nextjs/package.json`.
   - `lib/content/posts.ts` exports deduplicated real CSDN articles from `sourceData.posts` with `CSDN ↗` external links.
   - `/blog` renders a year-grouped hairline single-row Writing Index with multi-token search and tag filtering.
   - `/rss.xml`, `/sitemap.xml`, and `/llms.txt` index authentic CSDN links with zero forged `/blog/[slug]/` URLs.
3. **Restore `/timeline` Navigation & Pin Current Focus**:
   - Top nav restored to `首页 (/) · 项目 (/projects) · 博客 (/blog) · 时间线 (/timeline) · 简历 (/resume)`.
   - Retire `/now` route and fold current focus (`2026-12-07 · 进行中`) into the pinned top entry on `/timeline`.
4. **Full-Index Keyboard Search (`CommandPalette.tsx`)**:
   - Use `cmdk` + lazy-loaded `fuse.js` with full keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).
   - Fix `backdrop-blur-xs` -> valid Tailwind v3 `backdrop-blur-sm`.
   - Pin quick actions (`复制 Gmail`, `复制 QQ 邮箱`, `下载 PDF 简历`, `切换明暗主题`) in empty state and index 100% of projects, real CSDN blogs, and timeline milestones.
5. **3-Layer Differentiated Project Showcase (`app/page.tsx`)**:
   - Layer 01 (`Voling 日记`, `轻灵 Qling`): Full-width `16:7` `ProjectVisualStage` on top + 3-column structured narrative below.
   - Layer 02 (`codex-router`): 2-column OSS Contribution Ledger with clickable merged PR rows (`#178`, `#264`, `#295`, `#372`, `#374/#375`, `#308/#376`).
   - Layer 03 (`轻·棋局 XiangqiArena`, `Qling 出海智察`, `StudyLoop`): 3-column hairline grid with status dots.

## Non-Goals
- Never expose `qingqing` / `轻青`.
- Keep Google (`j8_26JKTQHL5HONTZXxBep7ok3TUYc1JUhVSGTOw-tg`) and Bing (`F112A761376B92CBD8912A3D73CB883E`) verification tags intact.
