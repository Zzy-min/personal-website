# Implementation Plan: 2026-12 Audit Remediation

1. **Docs**: Save spec and plan under `docs/superpowers/`.
2. **Assets**: Rename resume PDF/JPG to `resume.pdf` & `resume-preview.jpg`; render `og-card.png`, `favicon.ico`, and `apple-touch-icon.png`; visually inspect generated images.
3. **P0 Metadata & Security**: Update `lib/metadata.ts`, `app/layout.tsx`, `SiteLink.tsx`, `projects/[slug]/page.tsx`, `resume/page.tsx`, `Hero.tsx`, `source.ts`, and `scripts/check-static-output.mjs`.
4. **P1/P2 Features & UX**: Add 2026-12 essays in `summaries.ts`, `app/rss.xml/route.ts`, `public/llms.txt`, `app/now/page.tsx`, `ContactActions.tsx`, decluttered `app/page.tsx`, updated `sitemap.ts`, and `Footer.tsx`.
5. **Verification**: Update Vitest suites, run `npm test`, `npm run build`, `npm run check:out`, and headless Chrome desktop/mobile verification.
6. **Deploy & Live Check**: Commit & push to GitHub, deploy via UTF-8 `tar` over SSH, safely update & validate `qling.it.com` block in `Caddyfile`, and verify live HTTP statuses, headers, HTML tags, and sibling `xiangqiarena.com`.
