# Spec: Unified Gallery Exhibition Order & "Archival Paper · Sumi Ink" Design System

## Research Synthesis
Studying mature minimalist developer and design-engineer portfolios (Paco Coursey, Rauno Freiberg, Emil Kowalski, Lee Robinson), Swiss International Typographic Style, and gallery exhibition pacing converges on three structural laws:

1. **4-Act Gallery Cadence**
   - **Act I · Foyer (序厅 / Hero)**: Calm identity, one sharp thesis, immediate CTA (`下载 PDF 简历`, `在线预览`, `查看项目 ↗`), understated contact line (`HeroContactBar`), and a quiet museum-wall colophon strip (`<dl>`). Zero loud pill walls or competing badges.
   - **Act II · Main Exhibition (01 / 精选项目)** — Three distinct rooms in strict priority order:
     - **Hall 01 · Flagship Products (`01 Voling 日记`, `02 轻灵 Qling`)**: Full-width framed architectural plate (`FIG. 01` / `FIG. 02`) mounted on warm archival mat (`--mat`), paired beneath with an asymmetrical 2-column Swiss editorial plaque (left: catalog numeral, status, title, summary, underlined actions; right: 2 hairline engineering proof rows + inline deliverables & stack string).
     - **Hall 02 · Open-Source Contribution Ledger (`03 codex-router`)**: Directly on the archival canvas between crisp top/bottom hairline rules (`border-y`), zero inner box clutter. Left: identity, `3.9k+★ · 8 PRs 已合入`, concise summary, stack & links; Right: hairline clickable PR ledger (`#178`–`#376`).
     - **Hall 03 · Production & Multi-Platform Practice (`04–06`)**: Quiet 3-column hairline catalog with celadon dot (live production) / muted stone dot (open-source), inline mono stack string, and action links.
   - **Act III · Reading Room (02 / 最近文章)**: Single-column hairline index with tabular dates, authentic CSDN external links, subtle inline `CSDN ↗` indicator, 1-line summary, and quiet `↗` arrow.
   - **Act IV · Colophon (03 / 联系与合作)**: Serene asymmetric closing block with celadon hairline left rule and unified email-copy / social actions.

2. **"宣纸松墨 · 朱砂点睛" Unified Palette (Dual Theme)**
   - **Paper (default)**: `--bg: #f7f4ee`, `--surface: #fcfbf8`, `--surface-muted: #efece4`, `--mat: #efeae0`, `--text: #1b1917`, `--muted: #5c5750`, `--muted-light: #868077`, `--line: #e2ddd3`, `--line-dark: #c8c1b4`, `--accent: #2d5a47`, `--accent-soft: #e8f0eb`, `--accent-warm: #a64b2a`, `--btn-primary-bg: #1b1917`, `--btn-primary-text: #f7f4ee`, `--btn-primary-hover: #2d5a47`.
   - **Ink (dark)**: `--bg: #141311`, `--surface: #1b1a17`, `--surface-muted: #24221e`, `--mat: #ece8df` (keeps SVG diagrams crisp), `--text: #efece4`, `--muted: #a6a096`, `--muted-light: #787269`, `--line: #2c2924`, `--line-dark: #433e37`, `--accent: #6eb896`, `--accent-soft: rgba(110, 184, 150, 0.14)`, `--accent-warm: #d97b59`, `--btn-primary-bg: #efece4`, `--btn-primary-text: #141311`, `--btn-primary-hover: #6eb896`.

3. **Typography & Material Restraint**
   - Editorial serif display (`Iowan Old Style`, `Palatino Linotype`, `Source Han Serif SC`, `Noto Serif CJK SC`, `Songti SC`, `Georgia`, serif) paired with crisp Chinese/system sans body and monospace tabular metadata.
   - Fluid `clamp()` scales keeping `max <= 2.5 * min` for WCAG 200% zoom, `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, and unitless `line-height`.
   - Eliminate all scattered `zinc-*`, `blue-600`, `amber-900`, `#285943`, `#eef5f0`, `#fbf7f0`, `#7c5826`, `#fafaf8` hardcodes across components and sub-pages.

## Preservation & Non-Goals
- Keep all semantic labels, accessible names, routes, and zero-second recruiter affordances (`下载 PDF 简历`, `在线预览`, `一键复制联系邮箱 zzy19812007@gmail.com`, `⌘K`, Paper/Ink toggle, 5-item nav `首页 / 项目 / 博客 / 时间线 / 简历`, authentic CSDN links, `codex-router` PR ledger `#178`–`#376`).
- Keep Google (`j8_26JKTQHL5HONTZXxBep7ok3TUYc1JUhVSGTOw-tg`) and Bing (`F112A761376B92CBD8912A3D73CB883E`) verification tags untouched.
- Never expose `qingqing` / `轻青`.
