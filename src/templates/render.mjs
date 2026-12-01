// Templates: plain functions returning HTML strings. No dependencies.
import { site } from '../content/site.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const img = (src) => `/assets/img/work/${src}`;

/* ---------- Generated visuals --------------------------------------------------- */

// Entity diagram drawn from a real snapshot of prisma/schema.prisma.
export function schemaPlate(schema) {
  const pos = {
    AdminUser: [20, 30], Destination: [470, 30], BlogPost: [880, 30],
    TourPackage: [110, 270], Booking: [820, 270],
    Inquiry: [20, 500], NewsletterSubscriber: [330, 500], GalleryImage: [640, 500], Testimonial: [930, 500],
  };
  const W = 250, MAXF = 5;
  const boxes = {};
  let out = '';
  for (const m of schema.models) {
    const p = pos[m.name]; if (!p) continue;
    const scalars = m.fields.filter((f) => !f.rel && !f.list && !['createdAt', 'updatedAt'].includes(f.n));
    scalars.sort((a, b) => Number(b.pk) - Number(a.pk));
    const shown = scalars.slice(0, MAXF);
    const more = scalars.length - shown.length;
    const h = 40 + shown.length * 20 + (more > 0 ? 20 : 0) + 10;
    boxes[m.name] = { x: p[0], y: p[1], w: W, h };
    out += `<g><rect class="box" x="${p[0]}" y="${p[1]}" width="${W}" height="${h}" rx="3"/><rect class="hd" x="${p[0]}" y="${p[1]}" width="${W}" height="34" rx="3"/>` +
      `<text class="nm" x="${p[0] + 12}" y="${p[1] + 24}">${esc(m.name)}</text>`;
    shown.forEach((f, i) => {
      const y = p[1] + 54 + i * 20;
      out += `<text class="fl${f.pk ? ' pk' : ''}" x="${p[0] + 12}" y="${y}">${f.pk ? '◆ ' : ''}${esc(f.n)}${f.opt ? '?' : ''}</text><text class="ty" x="${p[0] + W - 12}" y="${y}">${esc(f.t)}</text>`;
    });
    if (more > 0) out += `<text class="fl" x="${p[0] + 12}" y="${p[1] + 54 + shown.length * 20}">+ ${more} more</text>`;
    out += '</g>';
  }
  const b = boxes;
  const edge = (from, to, d, label, lx, ly) =>
    b[from] && b[to] ? `<path class="rel" d="${d}"/><text class="rl" x="${lx}" y="${ly}">${label}</text>` : '';
  const mid = (n) => [b[n].x + b[n].w / 2, b[n].y + b[n].h / 2];
  let rel = '';
  if (b.Booking && b.Destination && b.TourPackage) {
    rel += edge('TourPackage', 'Destination', `M${b.TourPackage.x + 125},${b.TourPackage.y} C${b.TourPackage.x + 125},${b.Destination.y + 90} ${b.Destination.x - 90},${b.Destination.y + 90} ${b.Destination.x},${b.Destination.y + 90}`, 'N : 1', b.TourPackage.x + 135, b.TourPackage.y - 28);
    rel += edge('Booking', 'Destination', `M${b.Booking.x + 125},${b.Booking.y} C${b.Booking.x + 125},${b.Destination.y + 90} ${b.Destination.x + b.Destination.w + 90},${b.Destination.y + 90} ${b.Destination.x + b.Destination.w},${b.Destination.y + 90}`, 'N : 1', b.Booking.x + 135, b.Booking.y - 28);
    rel += edge('Booking', 'TourPackage', `M${b.Booking.x},${b.Booking.y + 70} L${b.TourPackage.x + b.TourPackage.w},${b.TourPackage.y + 70}`, 'N : 1', 600, b.Booking.y + 62);
  }
  return `<svg class="plate" viewBox="0 0 1200 700" role="img" aria-label="Entity diagram of the Global Horizons database: nine models. Booking relates to Destination and TourPackage; TourPackage relates to Destination.">${rel}${out}</svg>`;
}

// Deterministic topographic lines (Off The Grid identity).
export function topo(seed = 3) {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let d = '';
  const cx = 900, cy = 300;
  for (let r = 40; r < 620; r += 34) {
    const k = 6, ph = rnd() * 6, amp = 8 + r * 0.05;
    let path = '';
    for (let a = 0; a <= 360; a += 6) {
      const t = (a * Math.PI) / 180;
      const rr = r + Math.sin(t * 3 + ph) * amp + Math.sin(t * 5 + ph * 2) * amp * 0.5;
      path += `${a === 0 ? 'M' : 'L'}${(cx + Math.cos(t) * rr * 1.5).toFixed(1)},${(cy + Math.sin(t) * rr).toFixed(1)}`;
    }
    d += `<path d="${path}Z"/>`;
  }
  return `<svg class="proj-bg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".8">${d}</svg>`;
}

/* ---------- Shared chrome -------------------------------------------------------- */

const mailto = (subject = '') => `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

function header(projects, { dark = false } = {}) {
  return `<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<header class="bar" role="banner">
  <a class="bar__mark" href="/" aria-label="Levi S., home">L<b>S</b></a>
  <p class="bar__status mono"><i class="dot" aria-hidden="true"></i><span data-clock data-tz="${site.timezone}">Accra</span></p>
  <button class="bar__index" type="button" aria-expanded="false" aria-controls="index" data-index-open>Index</button>
</header>
<div class="index" id="index" role="dialog" aria-modal="true" aria-label="Site index" aria-hidden="true">
  <button class="index__close" type="button" data-index-close>Close</button>
  <div class="index__inner">
    <nav aria-label="Primary"><ol>
      <li><a href="/#profile"><span class="mono">01</span>Profile</a></li>
      <li><a href="/#approach"><span class="mono">02</span>Approach</a></li>
      <li><a href="/#work"><span class="mono">03</span>Work</a></li>
      <li><a href="/#capability"><span class="mono">04</span>Capability</a></li>
      <li><a href="/#contact"><span class="mono">05</span>Contact</a></li>
    </ol></nav>
    <div class="index__side">
      <div><h2 class="mono">Case studies</h2><ul>${projects.map((p) => `<li><a href="/work/${p.slug}/">${esc(p.title)}</a></li>`).join('')}</ul></div>
      <div><h2 class="mono">Elsewhere</h2><ul>
        <li><a href="${site.github}" rel="noopener">GitHub</a></li>
        <li><a href="${site.linkedin}" rel="noopener">LinkedIn</a></li>
        <li><a href="${mailto()}">${site.email}</a></li>
        <li><a href="/colophon/">Colophon</a></li></ul></div>
    </div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="foot on-ink"><div class="wrap foot__row">
  <p class="mono">© ${new Date().getFullYear()} Levi S. · ${esc(site.location)}</p>
  <nav aria-label="Footer" class="foot__row" style="gap:1.5rem"><a href="${site.github}" rel="noopener">GitHub</a><a href="${site.linkedin}" rel="noopener">LinkedIn</a><a href="${mailto()}">Email</a><a href="/colophon/">Colophon</a></nav>
</div></footer>`;
}

export function layout({ title, description, path, body, projects, ogImage = '/assets/img/og.png', jsonld = '', bodyAttrs = '', noindex = false, bg = '#ECE7DC' }) {
  const url = site.url + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="${bg}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Levi S.">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=__CSS__">
<script>document.documentElement.classList.add('js')</script>
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ''}
</head>
<body ${bodyAttrs}>
${header(projects)}
${body}
${footer()}
<script src="/assets/js/site.js?v=__JS__" defer></script>
</body>
</html>`;
}

/* ---------- Home -------------------------------------------------------------------- */

export function home({ projects, schema }) {
  const flagship = projects.find((p) => p.flagship) || projects[0];
  const others = projects.filter((p) => p !== flagship);
  const idx = (p) => pad(projects.indexOf(p) + 1);
  const heroWords = (w, c = '') => `<span class="line"><span class="word ${c}">${w}</span></span>`;

  const hero = `<section class="hero" id="top" data-section aria-labelledby="name">
<div class="wrap"><div class="hero__grid">
  <p class="hero__kicker mono">Portfolio · ${esc(site.experience)} building web software</p>
  <h1 class="hero__name" id="name" aria-label="Levi S.">${heroWords('Levi')}${heroWords('S.')}</h1>
  <figure class="hero__photo">
    <img src="/assets/img/portrait/levi-1000.webp" srcset="/assets/img/portrait/levi-560.webp 560w, /assets/img/portrait/levi-1000.webp 1000w" sizes="(min-width:900px) 42vw, 100vw" width="1000" height="1249" alt="Portrait of Levi S., a full-stack software engineer, in monochrome" fetchpriority="high">
    <figcaption class="mono">Fig. 01 · Levi S. · ${esc(site.location)}</figcaption>
  </figure>
  <p class="hero__title mono">${esc(site.title.toUpperCase()).replace('FULL-STACK ', 'FULL-STACK<br>')}</p>
  <div class="hero__statement"><p>${esc(site.hero.statement)}</p><p class="hero__sub">${esc(site.hero.sub)}</p></div>
  <div class="hero__ctas"><a class="cta" href="#work">Selected work <span aria-hidden="true">↓</span></a><a class="cta cta--ghost" href="#contact">Start a conversation <span aria-hidden="true">→</span></a></div>
  <ul class="hero__meta mono"><li>${esc(site.location)} · ${esc(site.coords)}</li><li><i class="dot" aria-hidden="true"></i>${esc(site.availability)}</li></ul>
</div></div></section>`;

  const profile = `<section class="sec" id="profile" data-section aria-labelledby="profile-h"><div class="wrap grid">
  <p class="profile__label mono" id="profile-h">01 — Profile</p>
  <p class="profile__lead" data-reveal>${esc(site.profile.lead).replace('chain of decisions', '<em>chain of decisions</em>')}</p>
  <div class="profile__body" data-reveal style="--d:.1s">${site.profile.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
  <dl class="facts" data-reveal style="--d:.2s">${site.profile.facts.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</div></section>`;

  const approach = `<section class="sec on-ink" id="approach" data-section aria-labelledby="approach-h"><div class="wrap">
  <div class="sec__head"><span class="mono">02 — Approach</span><span class="mono">How I build</span></div>
  <h2 class="approach__title" id="approach-h" data-reveal>Four rules the <em>code</em> already follows.</h2>
  <ol class="approach__list">${site.approach.map((a, i) => `<li class="principle" data-reveal style="--d:${i * 0.08}s"><span class="principle__n" aria-hidden="true">${a.n}</span><h3>${esc(a.h)}</h3><p>${esc(a.p)}</p></li>`).join('')}</ol>
</div></section>`;

  const flagBlock = `<article class="flag" data-reveal>
  <div><p class="mono flag__tag">${idx(flagship)} · Flagship case study</p><h3>${esc(flagship.title)}</h3><p>${esc(flagship.subtitle)}</p>
    <dl class="flag__facts">${flagship.facts.slice(0, 3).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <a class="cta" href="/work/${flagship.slug}/">Read the case study <span aria-hidden="true">→</span></a></div>
  <div class="flag__plate" aria-hidden="true">${schemaPlate(schema)}</div>
  <a class="cover" href="/work/${flagship.slug}/" tabindex="-1" aria-hidden="true"></a>
</article>`;

  const rows = others.map((p) => {
    const thumb = p.screens[0] ? img(p.screens[0].src) : '';
    return `<a class="row" href="/work/${p.slug}/" data-img="${thumb}" style="--rc:${themeAccent(p.theme)}" data-reveal>
    <span class="row__n mono">${idx(p)}</span>
    <span class="row__t">${esc(p.title)}</span>
    <span class="row__k mono">${esc(p.kind)}</span>
    <span class="row__s mono">${esc(p.stack.slice(0, 3).join(' / '))}</span>
    <span class="row__arrow" aria-hidden="true">→</span>
    <span class="row__sub">${esc(p.summary)}</span>
    ${thumb ? `<img class="row__thumb" src="${thumb}" alt="" loading="lazy" width="${p.screens[0].w}" height="${p.screens[0].h}">` : ''}
  </a>`;
  }).join('');

  const work = `<section class="sec" id="work" data-section aria-labelledby="work-h"><div class="wrap">
  <div class="sec__head"><span class="mono">03 — Selected work</span><span class="mono">${pad(projects.length)} case studies</span></div>
  <h2 class="work__title" id="work-h" data-reveal>Selected <em class="serif" style="color:var(--signal)">work</em></h2>
  ${flagBlock}
  <div class="rows"><div class="rows__head mono"><span>Also built</span><span>Concept builds are labelled as such</span></div>${rows}</div>
</div></section>
<div class="preview" data-preview aria-hidden="true"><img alt="" width="480" height="300"></div>`;

  const caps = site.capabilities.filter((c) => c.status !== 'hold');
  const capability = `<section class="sec on-ink" id="capability" data-section aria-labelledby="cap-h"><div class="wrap">
  <div class="sec__head"><span class="mono">04 — Capability</span><span class="mono">By engineering role</span></div>
  <h2 class="cap__title" id="cap-h" data-reveal>Engineering <em class="serif" style="font-style:italic">profile</em></h2>
  <div class="cap">${caps.map((c, i) => `<div class="cap__row" data-reveal>
    <div><div class="cap__role"><span class="mono">${pad(i + 1)}</span>${esc(c.role)}</div><p class="cap__lead">${esc(c.lead)}</p></div>
    <ul class="cap__items">${c.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
    <div class="cap__ev"><span class="mono">Shown in</span><div class="chips">${c.evidence.map((slug) => { const p = projects.find((x) => x.slug === slug); return p ? `<a class="chip" href="/work/${slug}/">${esc(p.title)}</a>` : ''; }).join('')}</div></div>
  </div>`).join('')}</div>
</div></section>`;

  const contactForm = site.formEndpoint
    ? `<form class="form" data-form action="${esc(site.formEndpoint)}" method="POST"><label><span class="mono">Name</span><input name="name" required autocomplete="name"></label><label><span class="mono">Email</span><input type="email" name="email" required autocomplete="email"></label><label><span class="mono">Message</span><textarea name="message" required></textarea></label><button class="cta" type="submit" style="background:var(--paper);color:var(--signal)">Send message <span aria-hidden="true">→</span></button><p role="status" class="mono"></p></form>`
    : '';
  const contact = `<section class="sec on-signal contact" id="contact" data-section aria-labelledby="contact-h"><div class="wrap">
  <div class="sec__head"><span class="mono">05 — Contact</span><span class="mono">${esc(site.availability)}</span></div>
  <h2 id="contact-h" data-reveal>Let’s talk about the <em class="serif">work.</em></h2>
  <p class="contact__lead" data-reveal>${esc(site.contact.lead)}</p>
  <a class="contact__mail" href="${mailto()}" data-reveal>${site.email}</a>
  <div class="contact__cols">
    <div data-reveal><h3 class="mono">Start with a topic</h3><div class="chips">${site.contact.topics.map((t) => `<a class="chip" href="${mailto(t.subject)}">${esc(t.label)}</a>`).join('')}</div></div>
    <div class="contact__links" data-reveal><h3 class="mono">Elsewhere</h3><a href="${site.github}" rel="noopener">GitHub</a><br><a href="${site.linkedin}" rel="noopener">LinkedIn</a>${site.cv ? `<br><a href="${site.cv}">Curriculum vitae (PDF)</a>` : ''}</div>
    <div data-reveal>${contactForm || `<h3 class="mono">Based in</h3><p>${esc(site.location)}<br>Working remotely, worldwide.</p>`}</div>
  </div>
</div></section>`;

  const rail = `<nav class="rail" aria-label="Sections"><a href="#top"><span>Top</span>00</a><a href="#profile"><span>Profile</span>01</a><a href="#approach"><span>Approach</span>02</a><a href="#work"><span>Work</span>03</a><a href="#capability"><span>Capability</span>04</a><a href="#contact"><span>Contact</span>05</a></nav>`;

  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person', name: 'Levi S.', jobTitle: 'Full-Stack Software Engineer',
    url: site.url, email: site.email, image: `${site.url}/assets/img/portrait/levi-1000.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
    sameAs: [site.github, site.linkedin],
    knowsAbout: ['Full-stack web development', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'REST APIs'],
  });
  return layout({
    title: 'Levi S. — Full-Stack Software Engineer, Accra',
    description: 'Levi S. is a full-stack software engineer in Accra building complete web applications: Next.js and TypeScript interfaces, REST APIs, authentication and PostgreSQL data models. Open to remote roles.',
    path: '/', projects, jsonld: ld,
    body: `${rail}<main id="main">${hero}${profile}${approach}${work}${capability}${contact}</main>`,
  });
}

/* ---------- Project pages ------------------------------------------------------------------ */

const THEMES = {
  dossier: { bg: '#0F0F0E', ac: '#E8643A' }, apothecary: { bg: '#DDE5CF', ac: '#8A5A00' },
  ledger: { bg: '#06100C', ac: '#4FE0A0' }, chambers: { bg: '#F1ECE0', ac: '#8C6B2E' }, logbook: { bg: '#1B1812', ac: '#F08A3C' },
};
export const themeAccent = (t) => (THEMES[t] || THEMES.dossier).ac;

const screenFig = (s, i) => `<figure class="${s.kind === 'mobile' ? 'm' : 'd'}" data-reveal>
  ${s.kind === 'mobile' ? `<div class="phone"><img src="${img(s.src)}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" loading="lazy"></div>` : `<div class="frame"><img src="${img(s.src)}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`}
  <figcaption class="caption mono">${esc(s.caption)}</figcaption></figure>`;

const sec = (n, title, inner) => `<section class="psec" aria-labelledby="s${n}"><div class="wrap psec__grid"><div class="psec__label"><span class="mono">${pad(n)}</span><h2 id="s${n}">${esc(title)}</h2></div><div class="psec__body">${inner}</div></div></section>`;
const paras = (arr, lead = false) => `<div class="prose">${arr.map((t, i) => `<p${lead && i === 0 ? ' class="lead"' : ''}>${esc(t)}</p>`).join('')}</div>`;
const ticks = (arr) => `<ul class="ticks">${arr.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const decisions = (arr) => `<div class="decisions">${arr.map((d) => `<div><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></div>`).join('')}</div>`;
const table = (head, rows) => `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(head[0])} table"><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const code = (c) => `<div class="codeblock" data-reveal><header><h3>${esc(c.title)}</h3><span class="mono">${esc(c.file)}</span></header><pre tabindex="0" role="region" aria-label="Code: ${esc(c.title)}"><code>${esc(c.code)}</code></pre></div>`;

export function projectPage({ p, projects, schema }) {
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const t = THEMES[p.theme] || THEMES.dossier;
  let n = 0; const S = [];
  if (p.overview) S.push(sec(++n, 'Overview', paras(p.overview, true)));
  if (p.purpose) S.push(sec(++n, 'Problem and purpose', paras(p.purpose)));
  if (p.contribution) S.push(sec(++n, 'My engineering contribution', ticks(p.contribution)));
  if (p.architecture) S.push(sec(++n, 'Architecture and technical decisions', `<div class="prose"><p>${esc(p.architecture.intro)}</p></div>${decisions(p.architecture.decisions)}`));
  if (p.frontend) S.push(sec(++n, 'Frontend implementation', `<div class="prose"><p>${esc(p.frontend.intro)}</p></div>${ticks(p.frontend.points)}`));
  if (p.backend) S.push(sec(++n, 'Backend and API integration', `<div class="prose"><p>${esc(p.backend.intro)}</p></div>${p.backend.routes ? table(['Endpoint', 'Methods', 'Purpose'], p.backend.routes) : ''}`));
  if (p.data) S.push(sec(++n, 'Database', `<div class="prose"><p>${esc(p.data.intro)}</p></div>${ticks(p.data.points)}`));
  if (p.ai) S.push(sec(++n, 'AI integration', `<div class="prose"><p>${esc(p.ai.intro)}</p></div>${p.ai.points ? ticks(p.ai.points) : ''}`));
  if (p.code?.length) S.push(sec(++n, 'Selected code', p.code.map(code).join('')));
  if (p.challenges?.length) S.push(sec(++n, 'Engineering challenges', p.challenges.map((c) => `<div class="challenge" data-reveal><h3>${esc(c.h)}</h3><dl><div><dt class="mono">Problem</dt><dd>${esc(c.problem)}</dd></div><div><dt class="mono">Approach</dt><dd>${esc(c.approach)}</dd></div></dl></div>`).join('')));
  for (const x of p.extra || []) S.push(sec(++n, x.title, x.html));
  const rest = p.screens.slice(1);
  if (rest.length) S.push(sec(++n, 'The application', `<div class="screens">${rest.map(screenFig).join('')}</div>`));

  const lead = p.screens[0];
  const mob = p.screens.find((s) => s.kind === 'mobile');
  let visual = '';
  if (p.plates?.includes('schema') && schema && p.theme === 'dossier') {
    visual = `<figure class="hero-visual" data-reveal>${schemaPlate(schema)}<figcaption class="caption mono">Fig. 01 · Data model: nine models and three relations, drawn from a snapshot of the project’s Prisma schema</figcaption></figure>`;
  } else if (lead) {
    visual = `<figure class="hero-visual" data-reveal><div class="frame"><img src="${img(lead.src)}" width="${lead.w}" height="${lead.h}" alt="${esc(lead.alt)}" fetchpriority="high"></div>${p.theme === 'apothecary' && mob ? `<div class="phone"><img src="${img(mob.src)}" width="${mob.w}" height="${mob.h}" alt="${esc(mob.alt)}" loading="lazy"></div>` : ''}<figcaption class="caption mono">${esc(lead.caption)}</figcaption></figure>`;
    if (p.theme === 'apothecary' && mob) p.screens = p.screens.filter((s) => s !== mob);
  }
  const body = `<main id="main" class="proj"><header class="phead"><div class="wrap">
  <div class="phead__top mono"><a href="/#work">← Index</a><span>${pad(i + 1)} / ${pad(projects.length)}</span></div>
  <div class="phead__grid">
    <div class="phead__main"><h1 data-reveal>${esc(p.title)}</h1><p class="phead__sub" data-reveal style="--d:.1s">${esc(p.subtitle)}</p></div>
    <div class="phead__aside"><dl class="pmeta">
      <div><dt class="mono">Type</dt><dd>${esc(p.kind)}</dd></div>
      <div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>
      <div><dt class="mono">Year</dt><dd>${esc(p.year)}</dd></div>
      <div><dt class="mono">Stack</dt><dd>${esc(p.stack.join(' · '))}</dd></div>
      ${(p.facts || []).slice(0, 6).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
    </dl></div>
  </div>
  <div class="notice"><b>${esc(p.kind)}</b>${esc(p.disclosure || '')}</div>
  <div class="plinks">${p.links.live ? `<a class="cta" href="${p.links.live}" rel="noopener">Live application <span aria-hidden="true">↗</span></a>` : ''}${p.links.github ? `<a class="cta cta--ghost" href="${p.links.github}" rel="noopener">Source on GitHub <span aria-hidden="true">↗</span></a>` : ''}</div>
  ${visual}
</div></header>
${S.join('\n')}
<a class="next" href="/work/${next.slug}/"><div class="wrap"><span class="mono">Next case study · ${pad((i + 1) % projects.length + 1)}</span><strong>${esc(next.title)}</strong></div></a>
</main>`;
  return layout({
    title: `${p.title} — Case study · Levi S.`,
    description: `${p.title}: ${p.subtitle} ${p.kind}. Stack: ${p.stack.slice(0, 5).join(', ')}.`,
    path: `/work/${p.slug}/`, projects, bg: t.bg, bodyAttrs: `data-theme="${p.theme}"`,
    ogImage: '/assets/img/og.png',
    jsonld: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Levi S.', item: site.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Work', item: site.url + '/#work' },
      { '@type': 'ListItem', position: 3, name: p.title, item: `${site.url}/work/${p.slug}/` }] }),
    body: p.theme === 'logbook' ? body.replace('<header class="phead">', `<header class="phead">${topo(3)}`) : body,
  });
}

/* ---------- Colophon & 404 ------------------------------------------------------------------ */

export function colophon({ projects, sizes }) {
  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  const body = `<main id="main" class="proj" data-theme="dossier"><header class="phead"><div class="wrap">
  <div class="phead__top mono"><a href="/">← Home</a><span>Colophon</span></div>
  <h1 data-reveal>How this site is built.</h1>
  <p class="phead__sub" data-reveal>A zero-dependency static site: content as data, templates as functions, and nothing in the browser that the page does not need.</p></div></header>
${sec(1, 'Design', paras(['The identity is an engineering dossier: warm paper and ink surfaces, one signal colour, an editorial serif for display, a precise grotesk for text and a monospace for metadata and labels. Each case study carries its own palette and composition so the work reads as distinct products rather than cards in a grid.']))}
${sec(2, 'Typography', table(['Role', 'Typeface', 'Licence'], [['Display', 'Instrument Serif', 'SIL OFL'], ['Text', 'Inter Tight (variable)', 'SIL OFL'], ['Labels and code', 'JetBrains Mono (variable)', 'SIL OFL']]) + `<div class="prose" style="margin-top:1rem"><p>All fonts are self-hosted as WOFF2. The site makes no requests to third-party font services.</p></div>`)}
${sec(3, 'Architecture', paras(['Projects are data files. A small Node script reads them and writes static HTML, so the output deploys through GitHub Pages exactly as before: no build service, no runtime, no framework. A project with a status other than “published” is excluded from pages, navigation and the sitemap, which is how unfinished work stays off the site until it is ready.', 'Case-study sections are modular. Overview, architecture, frontend, backend, database, AI integration and any additional blocks render only when a project supplies them, so a Python or AI-backed project slots into the same template.']))}
${sec(4, 'Performance and accessibility', table(['Asset', 'Size (uncompressed)'], [['Home page HTML', kb(sizes.html)], ['Stylesheet', kb(sizes.css)], ['JavaScript', kb(sizes.js)], ['Fonts (4 files)', kb(sizes.fonts)]]) + `<div class="prose" style="margin-top:1rem"><p>Images are WebP with explicit dimensions. Motion respects the reduced-motion setting, interaction is keyboard-operable, headings and landmarks are semantic, and the page works without JavaScript. Page transitions use the browser’s native View Transitions where supported.</p></div>`)}
${sec(5, 'Delivery', paras(['Hosted on GitHub Pages at a custom domain registered with Namecheap. Metadata, canonical URLs, Open Graph tags, structured data and a sitemap are generated at build time.']))}
</main>`;
  return layout({ title: 'Colophon — Levi S.', description: 'How the Levi S. portfolio is designed and built: typography, architecture, performance and delivery.', path: '/colophon/', projects, bodyAttrs: 'data-theme="dossier"', bg: '#0F0F0E', body });
}

export function notFound({ projects }) {
  return layout({ title: 'Page not found — Levi S.', description: 'This page does not exist. Return to the portfolio of Levi S., full-stack software engineer.', path: '/404.html', projects, noindex: true,
    body: `<main id="main" class="notfound"><div class="wrap"><h1>404</h1><p class="phead__sub" style="font:400 2rem/1.2 var(--serif)">That page isn’t here.</p><p style="margin-top:1.5rem"><a class="cta" href="/">Back to the portfolio <span aria-hidden="true">→</span></a></p></div></main>` });
}
