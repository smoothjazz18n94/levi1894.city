# Adding a project

Projects are data. Nothing else in the codebase needs to change.

1. Create `src/content/projects/<slug>.mjs` (copy `global-horizons.mjs` as the model).
2. Put images in `src/assets/img/work/<slug>/` as WebP, and list them under `screens`
   with `src`, `w`, `h`, `kind` (`desktop` | `mobile`), `alt`, `caption`.
3. Set `status: 'published'` **only when the project is finished, tested and pushed to GitHub.**
   `draft` and `hold` projects are not built, not linked, and not in the sitemap.
4. Run `node build.mjs && node scripts/check.mjs`.

## Section modules

A case-study section renders only when its key exists, so a project shows exactly what it has.

| Key | Section |
|---|---|
| `overview`, `purpose`, `contribution` | Overview, Problem and purpose, Contribution |
| `architecture: { intro, decisions[] }` | Architecture and technical decisions |
| `frontend: { intro, points[] }` | Frontend implementation |
| `backend: { intro, routes[[endpoint, methods, purpose]] }` | Backend and API integration |
| `data: { intro, points[] }` | Database |
| `ai: { intro, points[] }` | AI integration (LLM calls, prompts, structured outputs, evaluation) |
| `code: [{ title, file, lang, code }]` | Selected code |
| `challenges: [{ h, problem, approach }]` | Engineering challenges |
| `extra: [{ title, html }]` | Any additional section (e.g. Testing, Docker and deployment, API docs) |

## Python / FastAPI / AI projects

- Add the project file with `stack: ['Python', 'FastAPI', ...]` and use `backend`, `data` and `ai` modules.
- In `src/content/site.mjs`, change the held capability row **“Python backend and AI engineering”**
  from `status: 'hold'` to published (delete the `status` line), edit its items to what the code
  proves, and list the project slug under `evidence`. Same for **“Quality and infrastructure”**
  once a test suite or Dockerfile exists in a published repository.
- Claims on the site must stay traceable to code. If a tool is not in a published repo, it is not listed.

## Held: GSecure Shipment

`src/content/projects/gsecure.mjs` has `status: 'hold'`. The file lists the conditions to publish
(credential rotated and removed from history; admin authentication and the unauthenticated update
endpoint fixed). Flip to `published` only when those are done.

## Deploying (after approval only)

GitHub Pages serves the repository root from `main`. `node build.mjs` writes the generated pages and
`assets/` to the root. Commit the generated output together with `src/`. Do not delete `CNAME`.
