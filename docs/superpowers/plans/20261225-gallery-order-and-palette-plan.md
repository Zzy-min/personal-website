# Plan: Unified Gallery Exhibition Order & "Archival Paper · Sumi Ink" Design System

## Steps
1. **Spec & Plan**: Record research-backed gallery pacing and token system under `docs/superpowers/`.
2. **Design Tokens (`tailwind.config.ts`, `globals.css`, `layout.tsx`)**:
   - Add semantic color tokens (`bg`, `surface`, `surface-muted`, `mat`, `text`, `muted`, `muted-light`, `line`, `line-dark`, `accent`, `accent-soft`, `accent-warm`/`seal`).
   - Update serif/sans/mono stacks, warm-tinted shadows, fluid `clamp()` heading scales, `tabular-nums`, and editorial eyebrow line.
   - Update `viewport.themeColor` to `#f7f4ee` while preserving verification meta tags.
3. **Shared Primitives & Chrome**:
   - Unify `Button.tsx`, `Badge.tsx`, `FilterGroup.tsx`, `Header.tsx` (editorial seal monogram `Z` with cinnabar dot), `Footer.tsx`, `HeroContactBar.tsx`, `ContactActions.tsx`, and `CommandPalette.tsx`.
4. **Homepage 4-Act Gallery Order**:
   - Refine `Hero.tsx` (Act I), `ProjectVisualStage.tsx` (`FIG. 0X` archival mat frame with text tabs), and `app/page.tsx` (Hall 01 asymmetrical 2-col Swiss plaque, Hall 02 borderless hairline PR ledger, Hall 03 3-col hairline catalog, Act III Reading Room, Act IV Colophon).
5. **Sub-Page Harmonization**:
   - Remove hardcoded `zinc-*` / `blue-600` / `amber-900` / hex accents across `app/blog/page.tsx`, `app/timeline/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/about/page.tsx`, and `app/resume/page.tsx`.
6. **Verification, Visual Inspection & Deploy**:
   - Run `npm.cmd test`, `npm.cmd run build`, `npm.cmd run check:out`.
   - Run Playwright desktop (`1440×900`) & mobile (`390×844`) audit in both Paper and Ink modes; inspect screenshots visually.
   - Commit & push to `codex/personal-site-rebuild` and `main`, deploy to `xiangqi-vps:/opt/sites/personal-website/releases/20261225-gallery-redesign` via relative symlink, and verify live HTTPS.
