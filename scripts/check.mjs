// Verifies the built site: links, assets, metadata, accessibility basics, held content.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const root = process.cwd();
const pages = ['index.html', '404.html', 'colophon/index.html', ...readdirSync('work').map((d) => `work/${d}/index.html`)];
let fails = 0; const bad = (m) => { console.error('✗', m); fails++; };
const exists = (u) => { const p = u.split('#')[0].split('?')[0]; if (!p) return true; const f = join(root, p.endsWith('/') ? p + 'index.html' : p); return existsSync(f) && statSync(f).isFile(); };
for (const pg of pages) {
  const h = readFileSync(pg, 'utf8');
  for (const [re, name] of [[/<title>[^<]{10,}/, 'title'], [/name="description" content="[^"]{40,}/, 'description'], [/rel="canonical"/, 'canonical'], [/property="og:image"/, 'og:image'], [/<h1[ >]/, 'h1'], [/<main id="main"/, 'main landmark'], [/lang="en"/, 'html lang']]) if (!re.test(h)) bad(`${pg}: missing ${name}`);
  if ((h.match(/<h1[ >]/g) || []).length !== 1) bad(`${pg}: expected exactly one h1`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) { if (!/\balt=/.test(m[0])) bad(`${pg}: img without alt`); if (!/width=/.test(m[0])) bad(`${pg}: img without dimensions`); }
  for (const m of h.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g)) for (const u of m[1].split(',').map((s) => s.trim().split(' ')[0])) if (u.startsWith('/') && !u.startsWith('//') && !exists(u)) bad(`${pg}: broken ${u}`);
  for (const m of h.matchAll(/href="(https?:[^"]+)"/g)) if (/example\.com|alex@/.test(m[1])) bad(`${pg}: placeholder link ${m[1]}`);
  if (/Lorem|TODO|0\+ (Years|Projects|Happy)/i.test(h)) bad(`${pg}: placeholder/unsupported stat text`);
  if (/gsecure/i.test(h)) bad(`${pg}: held project GSecure leaked into output`);
  if (/<script[^>]+src="https?:/.test(h) || /<link[^>]+href="https?:\/\/fonts/.test(h)) bad(`${pg}: third-party resource`);
}
const sm = readFileSync('sitemap.xml', 'utf8'); if (/gsecure/.test(sm)) bad('sitemap contains held project');
if (!existsSync('CNAME') || readFileSync('CNAME', 'utf8').trim() !== 'levi1894.city') bad('CNAME missing or changed');
console.log(fails ? `\n${fails} problem(s)` : `✓ ${pages.length} pages passed all checks`); process.exit(fails ? 1 : 0);
