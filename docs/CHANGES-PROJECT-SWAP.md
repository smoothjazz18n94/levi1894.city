# Project swap (30 Nov 2026)

Removed: Iryan Health & Organics, VaultGreen Bank, Rexford Peters Chambers, GSecure Shipment (held).
Added: Nexus AI, POS System, Le Boss Tours (each with a "Live application" link).
Kept: Global Horizons (flagship case study), Off The Grid (live, custom domain).

Also updated `src/content/site.mjs` so no capability claim depends on a removed project.
New entries are short on purpose: only facts that can be traced to the live link or to what you told me.
To expand one into a full case study, add sections and screenshots as described in ADDING-PROJECTS.md.

Rebuild: `node build.mjs && node scripts/check.mjs`. Verify external links on your machine: `node scripts/check-external.mjs`.
