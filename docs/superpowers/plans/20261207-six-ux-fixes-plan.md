# Plan: Fix 6 UX & Authenticity Regressions on qling.it.com

## Steps
1. **Spec & Plan**: Record design and execution plan under `docs/superpowers/`.
2. **Purge AI-Generated Blog Artifacts**:
   - Remove `nextjs/content/posts/`, `generated-onsite-posts.ts`, `render-markdown.ts`, `summaries.ts`, `scripts/build-posts.mjs`, `CopyCodeEnhancer.tsx`, `app/blog/[slug]/`, and `app/now/`.
   - Uninstall `gray-matter`, `marked`, `shiki`; install `cmdk` and `fuse.js`.
   - Refactor `lib/content/posts.ts`, `app/blog/page.tsx`, `app/rss.xml/route.ts`, `app/sitemap.ts`, `public/llms.txt`, and `app/globals.css`.
3. **Zero-Second Contact**:
   - Add `HeroContactBar.tsx` to `Hero.tsx`; add quick email-copy button to `Header.tsx`; update `ContactActions.tsx` dark-mode tokens.
4. **Navigation & Timeline**:
   - Restore `/timeline` in `source.ts` navigation; add pinned `isCurrent` entry in `recent-projects.ts`; highlight current entry in `app/timeline/page.tsx`; remove `/now` from `Footer.tsx`.
5. **Full-Index CommandPalette**:
   - Rebuild `CommandPalette.tsx` with `cmdk`, lazy `fuse.js`, quick actions, full coverage (pages, projects, all CSDN blogs, timeline), and `backdrop-blur-sm`.
6. **3-Layer Homepage Showcase & Honest Writing**:
   - Update `ProjectVisualStage.tsx` with optional top bar & caption; restructure `app/page.tsx` into Layer 01 (Flagship), Layer 02 (OSS PR Ledger), Layer 03 (3-col Grid), and honest CSDN `02 / WRITING`.
7. **Verification & Deploy**:
   - Update Vitest suites, run `npm.cmd test`, `npm.cmd run build`, `npm.cmd run check:out`.
   - Run Playwright headless Chrome desktop (`1440×900`) & mobile (`390×844`) verification.
   - Commit & push to `codex/personal-site-rebuild` and `main`, deploy to `xiangqi-vps` via relative symlink, and verify live HTTPS.
