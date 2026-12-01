# What remains unresolved (final list before your deployment decision)

## Needs you
1. **Rotate the GSecure MongoDB credential** and purge `.env` (and committed `node_modules`) from `gsecureshipment` history. GSecure stays excluded until its authentication is also fixed (login issues no token; `PUT /shipments/:id` is unauthenticated). A hardening patch can be prepared on request.
2. **Global Horizons live deployment** loads without destinations or packages. Seed it and label the fictional agency, destinations, packages and prices as demo content, then restore the link: one line in `src/content/projects/global-horizons.mjs` (instructions are in the file). Its repository link is live now.
3. **Real-device and real-browser QA:** iPhone and Android hardware, Safari (macOS/iOS), Firefox, a screen reader. Not possible in this environment. See `QA-REPORT.md`.
4. **Live URL check:** run `node scripts/check-external.mjs` (VaultGreen, the two github.io demos, offthegridescape.site, LinkedIn).
5. **Cleanup approval:** branch `cleanup-proposal` (patch included) removes `style.css`, `script.js` and `Personal/`. Not merged. `Personal/` also holds a duplicate of your photo; root `unnamed.jpg` is kept either way.
6. **Experience wording:** "3+ years" is used in the hero kicker, profile and facts, and in page metadata. You confirmed it; no other history or achievements are claimed. Edit in `src/content/site.mjs` if the wording should change.
7. **Deployment decision and steps** (yours): merge `redesign` into `main` and push. GitHub Pages settings, DNS, Namecheap and HTTPS are not touched by the change. Keep `CNAME`.

## Known limitations (deliberate)
- **No contact form and no CV link.** Contact is email, LinkedIn, GitHub and four pre-filled-subject email links.
- **Global Horizons has no screenshots** (needs a provisioned database); its hero is the data-model diagram. Send screenshots and they appear automatically.
- **Python, FastAPI, SQLAlchemy, AI/LLM, Docker, automated testing, Express/MongoDB** are not listed; rows are ready to switch on when evidence is published (`docs/ADDING-PROJECTS.md`).

## Recommended, outside this redesign
- **Concept demos are linked publicly.** VaultGreen's own pages show invented figures (e.g. customer counts, assets under management) and Rexford's show fictional testimonials. Add a visible "concept / demo" notice inside those two sites, as the portfolio labels them.
- **Off The Grid's live contact form does not send** (script cancels the Formspree submit). Real organisation: worth fixing.
- Add tests (e.g. around the Global Horizons booking route) and a Dockerfile if you want those capabilities listed later.
