# Implementation Plan: 2026-12 GitHub Sync & Resume Replacement

1. **Specs & Plans**: Record verified corrections and scope in `docs/superpowers/`.
2. **Resume Asset Pipeline**: Copy uploaded 1-page PDF to `nextjs/public/张子阳-AI-Agent开发实习生-20261207.pdf`, render a crisp 2.5x JPG preview (`张子阳-AI-Agent开发实习生-20261207-preview.jpg`), remove legacy `20260725-v3` assets, and visually verify the rendered JPG.
3. **Resume Page & Static Gate**: Update `nextjs/app/resume/page.tsx`, `nextjs/app/resume/layout.tsx`, and add `20260725-v3` to `FORBIDDEN` tokens in `nextjs/scripts/check-static-output.mjs`.
4. **Content Model**: Update `nextjs/lib/content/source.ts` and `nextjs/lib/content/recent-projects.ts` with verified Dec 2026 GitHub data, stack corrections, timeline items, and education/award profile info.
5. **Architecture SVGs & UI**: Refresh `voling/architecture.svg`, `qling/architecture.svg`, and `codex-router/architecture.svg`; polish `Hero.tsx`, `app/page.tsx`, and `app/about/page.tsx`.
6. **Tests**: Update `seo-and-privacy.test.ts`, `content-pages-redesign.test.tsx`, and `content-model.test.ts`.
7. **Verification & Deployment**: Run `npm test`, `npm run build`, `npm run check:out`, headless browser responsive/image checks across desktop & mobile, commit/push to `origin/main`, deploy via UTF-8 `tar` over SSH to `xiangqi-vps`, and verify live HTTP responses on `https://qling.it.com/`.
