# Design Spec: 2026-12 Audit Remediation & Conversion Upgrades

## Source
Based on the 2026-12-07 technical & UX audit (`qling_it_com.html`) of `https://qling.it.com/`.

## Scope
1. **P0 Technical, SEO & Security**:
   - Generate `1200×630` `public/og-card.png` and switch `OG_IMAGE` in `lib/metadata.ts` from `/og-card.svg` to `/og-card.png`.
   - Generate `public/favicon.ico` (`16×16`, `32×32`) and `public/apple-touch-icon.png` (`180×180`).
   - Stabilize resume URLs to `/resume.pdf` and `/resume-preview.jpg` (with friendly `download` filename `张子阳-AI-Agent开发实习生-20261207.pdf`).
   - Fix root `title` (`张子阳 | AI Agent 与全栈工程作品集`), add `alternates.canonical` and `alternates.types['application/rss+xml']`, and strip `?spm=` tracking parameters from CSDN URLs.
   - Enforce `rel="noopener noreferrer"` across external links (`SiteLink.tsx`, `app/projects/[slug]/page.tsx`).
   - Harden `qling.it.com` block in `/opt/chinese-chess/deploy/Caddyfile` with `Cache-Control`, HSTS, `X-Frame-Options`, CSP, `/resume.pdf` `Content-Disposition`, permanent redirect from `/张子阳-AI-Agent开发实习生-20261207.pdf` to `/resume.pdf`, and proper 404 handling.
2. **P1/P2 Content Sovereignty, UX & AI-Native**:
   - Add 2 grounded **2026-12** onsite engineering essays (`qling-v2-hardening-and-eval`, `codex-router-eight-prs-retrospective`) in `lib/content/summaries.ts`.
   - Route homepage `最近文章` onsite when `post.slug` exists (`站内全文` badge).
   - Declutter homepage top-3 spotlight project cards into a scannable 30-second format (header + role/tier + architecture preview + deliverables + concise summary + key deliverable).
   - Add one-click copy email buttons (`ContactActions.tsx`) in Contact section.
   - Add `/rss.xml`, `/llms.txt`, `/now/`, update `sitemap.ts`, and expose `/now`, `/rss.xml`, `/llms.txt` in `Footer.tsx`.
