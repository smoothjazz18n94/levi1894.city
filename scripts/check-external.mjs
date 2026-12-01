// Verifies every external link in the built site. Run locally: node scripts/check-external.mjs
// (Needs network access; Node >= 18.) LinkedIn often answers 999 to scripts: open it by hand once.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const files = ['index.html', '404.html', 'colophon/index.html', ...readdirSync('work').map((d) => `work/${d}/index.html`)];
const urls = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/href="(https?:\/\/[^"]+)"/g)) if (!m[1].startsWith('https://levi1894.city')) urls.add(m[1]);
let bad = 0;
for (const u of [...urls].sort()) {
  try {
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 link-check' }, signal: AbortSignal.timeout(15000) });
    const ok = r.status < 400;
    if (!ok) bad++;
    console.log(ok ? '✓' : '✗', r.status, u, r.url !== u ? `→ ${r.url}` : '');
  } catch (e) { bad++; console.log('✗ ERR', u, e.cause?.code || e.message); }
}
console.log(bad ? `\n${bad} link(s) need attention` : `\n✓ all ${urls.size} external links respond`);
