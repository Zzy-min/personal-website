# Design Spec: 2026-12 GitHub Project Sync, UI Polish & Resume Replacement

## Goals
1. Synchronize `Zzy-min/personal-website` (`https://qling.it.com/`) with the latest verified GitHub repository state (as of `2026-12-07`) and the user's new resume PDF.
2. Correct factual inaccuracies in project tech stacks and metrics against real repositories.
3. Replace the July 2026 `/resume` PDF and preview image with the December 2026 1-page resume (`张子阳-AI-Agent开发实习生-20261207.pdf`), and remove legacy resume assets.

## Verified Factual Updates
- **Voling 日记 (`Zzy-min/voonie`)**: Correct `Taro 微信小程序` to `微信原生小程序 (TypeScript / WXML / WXSS)`, alongside React 19 Web, FastAPI, SQLAlchemy, Alembic, Redis (ARQ), and RecorderManager / Faster Whisper.
- **轻灵 Qling (`Zzy-min/qling`, pushed `2026-12-06`)**: Reflect `v1.5.0` release across GitHub Release, npm (`@qlingzzy/qling`), WinGet (`Zzy-min.qling`, PR `#494170`), and Scoop (`Zzy-min/scoop-qling`); unified CLI / TUI / Electron + React Desktop; SQLite persistence; Computer Use v3, domain verification v3, and Dec 2026 `v2.0.0` hardening & SWE-bench/OSWorld evaluation.
- **codex-router (`duolahypercho/codex-router`, `3.9k+ Stars`)**: Highlight the 8 merged PRs (`#178`, `#264`, `#295`, `#308`, `#372`, `#374`, `#375`, `#376`) and `Zzy-min/antigravity-oauth-integration`.
- **轻·棋局 XiangqiArena (`Zzy-min/Chinese-chess`, pushed `2026-11-27`)**: Add Nov 2026 visual/performance governance, 10-bug audit fixes (`BUG-001`–`BUG-010`, H2 driver, a11y), floating rule pill, and board jitter/adjudication fixes.
- **Qling 出海智察 (`Zzy-min/qling-crossborder-insight`, pushed `2026-12-02`)**: Correct `FastAPI` to `Node.js` (`server/`), with React 19, TypeScript, Dexie, Zod, Electron, Playwright (`306` unit/server tests, `14` E2E, `200` golden eval, `12/12` Bailian contract eval with 0 hallucinations, `40/200` human review, local CSV import up to 100 products / 10,000 rows, dual fingerprints `v1.2`/`v1.3`).
- **Archive & Profile**: Fix `qling-trade` stack to TypeScript local-first ETF planning/paper trading; add `scoop-qling` and `prompt-engineering`; add education/award (`郑州轻工业大学 · 软件工程大二`, `第 17 届蓝桥杯 Java 省赛二等奖`); continue excluding `qingqing` / `轻青`.
- **Resume Page (`/resume`)**: Replace `/张子阳-AI-Agent实习生-20260725-v3.pdf` and its previews with `/张子阳-AI-Agent开发实习生-20261207.pdf` and `/张子阳-AI-Agent开发实习生-20261207-preview.jpg`.
