# Implementation Plan: Blog Markdown Overhaul & Editorial UI Upgrade

1. **Repo Hygiene & Deploy Config**: Write spec/plan, update `.gitignore` & `vercel.json`, update `deploy/` manifests, `git rm` tracked binaries, and install `gray-matter`, `marked`, `shiki`.
2. **Markdown Pipeline**: Implement `nextjs/lib/content/markdown-posts.ts`, update `source.ts` (`Post` interface & 5-item `navigation`), and update `posts.ts` (`onsitePosts`, `externalArchivePosts`).
3. **20 Onsite Essays**: Author 20 Markdown files under `nextjs/content/posts/*.md` covering all 6 featured projects and 15 core CSDN articles/series.
4. **Blog & RSS UI**: Implement `CopyCodeEnhancer.tsx`, refactor `app/blog/[slug]/page.tsx` (sticky TOC + Shiki prose), refactor `app/blog/page.tsx` (dual-tab year-grouped hairline list), filter `app/rss.xml/route.ts` to onsite essays, and update `public/llms.txt`.
5. **Editorial Design System**: Remove body gridlines and add Paper/Ink CSS tokens in `globals.css`, implement `ThemeToggle.tsx` & `CommandPalette.tsx`, update `layout.tsx`, `Header.tsx`, `Footer.tsx`, `Hero.tsx`, `ProjectVisualStage.tsx`, and `app/page.tsx`.
6. **Verify & Deploy**: Update Vitest tests, run `npm test`, `npm run build`, `npm run check:out`, headless Chrome desktop/mobile + dark-mode + `⌘K` checks, push to GitHub, switch VPS `compose.mount.override.yaml` & `Caddyfile` safely (preserving `xiangqiarena.com` & `vonnie.xyz`), and verify all live URLs.
