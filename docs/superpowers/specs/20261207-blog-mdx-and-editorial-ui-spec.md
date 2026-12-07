# Design Spec: 2026-12 Blog Full-Text Overhaul, Editorial UI Redesign & Deploy Sync Fix

## Overview
Based on the architectural & UI blueprint for `Zzy-min/personal-website`:
1. **Deploy & Hygiene**:
   - Fix Docker bind-mount symlink resolution on `xiangqi-vps` by mounting parent `/opt/sites/personal-website:/srv/personal-website-root:ro` and using relative `current` symlinks (`releases/<id>`).
   - Remove tracked binary artifacts (`nextjs/acceptance-*.png`, `nextjs/release-latest.tar.gz`) and ignore them in `.gitignore`.
   - Add permanent host-matched 301 redirect in `vercel.json` from `personal-website-beige-omega.vercel.app` to `https://qling.it.com`.
2. **Blog Full-Text Architecture**:
   - Store 20 onsite full-text technical essays in `nextjs/content/posts/*.md` with YAML frontmatter, parsed at build time via `gray-matter` + `marked` + `shiki` (dual light/dark themes), with auto-generated TOC and copy-code buttons.
   - Refactor `/blog` to a compact 3-column hairline Featured strip + dual-tab (`站内深度全文` / `早期 CSDN 归档`) year-grouped hairline list (zero card wall).
   - Refactor `/blog/[slug]` to restrained `<h1>`, `68ch` reading measure, sticky desktop TOC, and prev/next navigation.
   - Filter `/rss.xml` to onsite full-text essays only.
3. **Editorial UI & Design System (`.impeccable.md`)**:
   - Remove `36px × 36px` body gridlines; introduce Paper (`#fafaf9`) & Ink (`#121312`) dark mode toggle (`ThemeToggle.tsx`).
   - Add `⌘K` Command Palette (`CommandPalette.tsx`) and streamline `Header.tsx` (`首页 · 项目 · 博客 · Now · 简历`).
   - Refactor `Hero.tsx` to a focused single-column layout with a 4-column hairline metadata strip.
   - Refactor `app/page.tsx` top-3 projects into a 55/45 asymmetric spotlight layout (`ProjectVisualStage.tsx`) and Tier 03 into a 3-column hairline grid.
