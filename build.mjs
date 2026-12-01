// Static site generator. Zero dependencies. Usage: node build.mjs
// Reads src/content + src/templates, writes generated HTML to the repo root
// (GitHub Pages serves from the root of main). Never touches CNAME.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { site } from './src/content/site.mjs';
import { home, projectPage, colophon, notFound } from './src/templates/render.mjs';

const root = process.cwd();
if (!existsSync(join(root, 'CNAME'))) console.warn('! CNAME not found at repo root: custom domain would be lost. Aborting.') || process.exit(1);

const read = (p) => readFileSync(join(root, p), 'utf8');
const out = (p, data) => { const f = join(root, p); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, data); };
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);

// 1. Content ----------------------------------------------------------------
const dir = join(root, 'src/content/projects');
const all = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.mjs'))) {
  all.push((await import(pathToFileURL(join(dir, f)).href)).default);
}
const projects = all.filter((p) => p.status === 'published').sort((a, b) => a.order - b.order);
const held = all.filter((p) => p.status !== 'published').map((p) => `${p.slug} (${p.status})`);
const schema = JSON.parse(read('src/content/data/global-horizons.schema.json'));

// 2. Assets (fully regenerated; src/assets is the source of truth) ----------------
rmSync(join(root, 'assets'), { recursive: true, force: true });
cpSync(join(root, 'src/assets'), join(root, 'assets'), { recursive: true });
out('assets/img/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0F0F0E"/><text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#ECE7DC">L<tspan font-style="italic" fill="#E8643A">S</tspan></text></svg>`);
const cssV = hash(read('assets/css/site.css')), jsV = hash(read('assets/js/site.js'));
const stamp = (html) => html.replace('__CSS__', cssV).replace('__JS__', jsV);

// 3. Pages ---------------------------------------------------------------------------
const homeHtml = stamp(home({ projects, schema }));
out('index.html', homeHtml);
for (const p of projects) out(`work/${p.slug}/index.html`, stamp(projectPage({ p: structuredClone(p), projects, schema })));
const fontsDir = join(root, 'assets/fonts');
const sizes = {
  html: Buffer.byteLength(homeHtml),
  css: statSync(join(root, 'assets/css/site.css')).size,
  js: statSync(join(root, 'assets/js/site.js')).size,
  fonts: readdirSync(fontsDir).filter((f) => f.endsWith('.woff2')).reduce((a, f) => a + statSync(join(fontsDir, f)).size, 0),
};
out('colophon/index.html', stamp(colophon({ projects, sizes })));
out('404.html', stamp(notFound({ projects })));

// 4. SEO files ---------------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...projects.map((p) => `/work/${p.slug}/`), '/colophon/'];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`Built ${projects.length} case studies: ${projects.map((p) => p.slug).join(', ')}`);
console.log(`Excluded: ${held.join(', ') || 'none'}`);
console.log('Sizes (uncompressed):', Object.entries(sizes).map(([k, v]) => `${k} ${(v / 1024).toFixed(1)}KB`).join(' · '));
