# Redesign: changes for review (branch `redesign`, not pushed, not deployed)

Rollback points: git tag `pre-redesign-snapshot` (= current `main`), and the zip backup delivered separately.

## Modified
- `index.html`: replaced by the generated home page.

## Added
- `build.mjs`, `package.json`, `scripts/check.mjs`: zero-dependency generator and verification script.
- `src/`: content (site + projects), templates, CSS, JS, fonts, optimized images.
- Generated: `work/<slug>/index.html` (5), `colophon/`, `404.html`, `sitemap.xml`, `robots.txt`, `assets/`.
- `docs/`: this file and ADDING-PROJECTS.md.

## Untouched (kept on purpose)
`CNAME`, `Personal/`, `style.css`, `script.js`, `unnamed.jpg`.
`style.css` and `script.js` are no longer referenced by the new `index.html`; `Personal/` is the stale
duplicate with placeholder email `alex@example.com` that is publicly reachable at `/Personal/`.
Recommend removing these after you approve, in a separate commit. Nothing has been deleted.

## Not touched
DNS, Namecheap, HTTPS, GitHub Pages settings, `main` branch.

## Update after your review
- Global Horizons: live link removed; demo-content disclosure added.
- QA fixes (see QA-REPORT.md); `scripts/check-external.mjs` added.
- GSecure remains `status: 'hold'`: not built, not in sitemap.
- Cleanup prepared as separate branch `cleanup-proposal` (+ patch). **Not applied.**
- Contact/CV: unchanged. No form, no CV link.
- See UNRESOLVED.md for the final open list.
