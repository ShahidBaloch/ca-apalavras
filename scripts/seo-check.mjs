// SEO checklist check (docs/seo-checklist.md) for the built site.
// Run after `npm run build`:  npm run check:seo        (add -- --external to also open every external link)
// Exit code 1 when an error is found. Warnings are printed but do not fail the check.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const SITE = 'https://cacapalavrasonline.com';
const CHECK_EXTERNAL = process.argv.includes('--external');
const KEYWORDS = JSON.parse(readFileSync('scripts/seo-keywords.json', 'utf8'));
// Trust and legal pages: no target keyword, no keyword rules.
const LEGAL = new Set(['/sobre', '/contato', '/privacidade', '/termos-de-uso', '/politica-de-cookies', '/aviso-legal']);
const LIMITS = { title: [50, 60], titleMax: 65, desc: [140, 160], density: [0.4, 0.95], prose: [400, 1200], external: [1, 3], internalMin: 3, sentence: 20 };
const CTA = /\b(jogue|imprima|crie|veja|baixe|descubra|confira|monte|leia|escolha|experimente|aprenda|use|comece|encontre|salve|siga|conheca|escreva|digite)\b/;
const STOP = new Set(['de', 'da', 'do', 'das', 'dos', 'para', 'em', 'e', 'o', 'a', 'no', 'na', 'um', 'uma', 'por', 'com']);

// ---------- helpers ----------
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[ºª]/g, '').toLowerCase();
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&[a-z]+;|&#\d+;/g, ' ');
const strip = (h) => decode(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<template[\s\S]*?<\/template>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// Words of 2+ characters: single letters of the puzzle grids are not content.
const words = (t) => (t.match(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu) ?? []).filter((w) => w.length > 1);
const KW = /(?<![a-z])caca[\s-]palavras(?![a-z])/g;
const hasKw = (s) => /(?<![a-z])caca[\s-]palavras(?![a-z])/.test(norm(s));
const kwTokens = (kw) => norm(kw).split(/\s+/).filter((t) => t && !STOP.has(t));
const hasAllTokens = (s, kw) => {
  const w = new Set(norm(s).split(/[^a-z0-9]+/));
  return kwTokens(kw).every((t) => w.has(t));
};
const pathOf = (file) => {
  const p = '/' + relative(DIST, file).split(sep).join('/').replace(/\.html$/, '');
  return p === '/index' ? '/' : p;
};
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});

if (!existsSync(DIST)) {
  console.error('dist/ not found: run `npm run build` first.');
  process.exit(1);
}

const pages = new Map();
for (const f of walk(DIST)) {
  const raw = readFileSync(f, 'utf8');
  const head = raw.split('</head>')[0];
  pages.set(pathOf(f), { raw, head, noindex: /<meta name="robots" content="[^"]*noindex/.test(head) });
}

const errors = new Map();
const warnings = new Map();
const err = (p, m) => (errors.get(p) ?? errors.set(p, []).get(p)).push(m);
const warn = (p, m) => (warnings.get(p) ?? warnings.set(p, []).get(p)).push(m);
const titles = new Map();
const descs = new Map();
const inbound = new Map();
const externalLinks = new Set();
const rows = [];

for (const [path, { raw, head, noindex }] of pages) {
  // ---------- every page: clean HTML ----------
  if (!/^\s*<!doctype html>/i.test(raw)) err(path, 'missing <!DOCTYPE html>');
  if (!/<html lang="pt-BR"/.test(raw)) err(path, '<html lang> is not pt-BR');
  const ids = [...raw.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dup.length) err(path, `duplicate id: ${dup.slice(0, 3).join(', ')}`);
  for (const js of raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(js[1]);
    } catch {
      err(path, 'JSON-LD does not parse');
    }
  }
  // Broken internal links (every link on the page, nav and footer included).
  for (const m of raw.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith('http') && !href.startsWith(SITE)) externalLinks.add(href);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const target = href.split(/[?#]/)[0] || '/';
    if (!pages.has(target) && !existsSync(join(DIST, target))) err(path, `broken internal link ${href}`);
  }
  if (noindex) continue;

  // ---------- on-page ----------
  const title = strip(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const desc = decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  titles.set(title, [...(titles.get(title) ?? []), path]);
  descs.set(desc, [...(descs.get(desc) ?? []), path]);
  const kw = KEYWORDS[path];
  const legal = LEGAL.has(path);
  if (!kw && !legal) err(path, 'no main keyword in scripts/seo-keywords.json');

  if (title.length > LIMITS.titleMax) err(path, `title ${title.length} chars (max ${LIMITS.titleMax})`);
  else if (title.length < LIMITS.title[0] || title.length > LIMITS.title[1]) warn(path, `title ${title.length} chars (aim ${LIMITS.title.join('–')})`);
  if (desc.length < LIMITS.desc[0] || desc.length > LIMITS.desc[1]) err(path, `meta description ${desc.length} chars (need ${LIMITS.desc.join('–')})`);
  if (!hasKw(desc)) err(path, 'meta description without "caça palavras"');
  if (!CTA.test(norm(desc))) warn(path, 'meta description without a call to action');

  const canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical !== SITE + (path === '/' ? '/' : path)) err(path, `canonical is ${canonical ?? 'missing'}`);
  if (path !== path.toLowerCase() || path.length > 60) warn(path, 'URL slug not short and lowercase');

  const mainHtml = raw.split(/<main\b/)[1]?.split('</main>')[0] ?? '';
  const h1s = [...mainHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => strip(m[1]));
  if (h1s.length !== 1) err(path, `${h1s.length} H1 tags (need 1)`);
  const levels = [...raw.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  levels.forEach((l, i) => i && l > levels[i - 1] + 1 && err(path, `heading skips h${levels[i - 1]} → h${l}`));
  const h2s = [...mainHtml.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1]));

  if (kw) {
    if (!hasAllTokens(title, kw)) err(path, `title misses keyword "${kw}"`);
    else {
      const first = kwTokens(kw)[0];
      const pos = norm(title).split(/[^a-z0-9]+/).filter(Boolean).indexOf(first);
      if (pos > 3) warn(path, `keyword starts at word ${pos + 1} of the title (aim: near the start)`);
    }
    if (h1s[0] && !hasAllTokens(h1s[0], kw) && !hasKw(h1s[0])) err(path, `H1 misses keyword "${kw}"`);
    if (!h2s.some(hasKw)) err(path, 'no H2 with "caça palavras"');
  }

  // Content of <main> after the H1, without figures and navigation.
  const content = mainHtml.replace(/<figure[\s\S]*?<\/figure>|<nav[\s\S]*?<\/nav>/g, ' ');
  const afterH1 = content.split(/<\/h1>/).slice(-1)[0];
  if (kw && !hasKw(words(strip(afterH1)).slice(0, 100).join(' '))) err(path, '"caça palavras" not in the first 100 words');

  // Keyword density: whole body text, both spellings counted.
  const bodyWords = words(strip(raw.split(/<body\b/)[1] ?? ''));
  const hits = (norm(bodyWords.join(' ')).match(KW) ?? []).length;
  const density = (100 * hits) / Math.max(bodyWords.length, 1);
  if (!legal && (density < LIMITS.density[0] || density > LIMITS.density[1])) err(path, `keyword density ${density.toFixed(2)}% (need ${LIMITS.density.join('–')}%)`);
  if (legal && density > LIMITS.density[1]) err(path, `keyword density ${density.toFixed(2)}% (max ${LIMITS.density[1]}%)`);

  // Prose words: paragraphs, list items, headings, FAQ and captions, without game, sheets and card lists.
  let prose = mainHtml
    .replace(/<script[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>|<template[\s\S]*?<\/template>|<astro-island[\s\S]*?<\/astro-island>/g, ' ')
    .replace(/<(article|div|section)\b[^>]*class="[^"]*\bsheet[^"]*"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<ul\b[^>]*class="[^"]*\b(card-grid|pill-list|word-list|ws-words)[^"]*"[^>]*>[\s\S]*?<\/ul>/g, ' ')
    .replace(/<button[\s\S]*?<\/button>/g, ' ');
  const proseText = [...prose.matchAll(/<(p|li|h[1-4]|summary|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2])).join(' ');
  const proseCount = words(proseText).length;
  if (proseCount < LIMITS.prose[0] || proseCount > LIMITS.prose[1]) err(path, `${proseCount} prose words (need ${LIMITS.prose.join('–')})`);

  // Images: alt on every image, keyword in at least one, licence fields in ImageObject schema.
  const imgs = [...mainHtml.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const alts = imgs.map((i) => i.match(/\balt="([^"]*)"/)?.[1]);
  if (alts.some((a) => a === undefined)) err(path, 'image without alt attribute');
  if (kw && imgs.length && !alts.some((a) => a && hasKw(a))) warn(path, 'no image alt with "caça palavras"');
  if (!imgs.length && !legal) warn(path, 'no image');
  for (const js of raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const visit = (o) => {
      if (Array.isArray(o)) return o.forEach(visit);
      if (!o || typeof o !== 'object') return;
      if (o['@type'] === 'ImageObject') for (const k of ['license', 'acquireLicensePage', 'copyrightNotice']) if (!(k in o)) err(path, `ImageObject without ${k}`);
      Object.values(o).forEach(visit);
    };
    try {
      visit(JSON.parse(js[1]));
    } catch {}
  }

  // Links in the content (header, breadcrumbs and footer are outside <main>).
  const links = [...content.matchAll(/<a\b[^>]*href="([^"#][^"]*)"/g)].map((m) => m[1]);
  const internal = [...new Set(links.filter((l) => l.startsWith('/')).map((l) => l.split(/[?#]/)[0] || '/'))];
  const external = links.filter((l) => l.startsWith('http') && !l.startsWith(SITE));
  for (const l of internal) if (l !== path) inbound.set(l, (inbound.get(l) ?? 0) + 1);
  if (internal.length < LIMITS.internalMin) warn(path, `${internal.length} internal links in the content (aim ${LIMITS.internalMin}+)`);
  if (!legal && (external.length < LIMITS.external[0] || external.length > LIMITS.external[1])) warn(path, `${external.length} external links (aim ${LIMITS.external.join('–')})`);

  // Short sentences: average under 20 words.
  const sentences = [...content.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .flatMap((m) => strip(m[2]).split(/(?<=[.!?:])\s+/))
    .filter((s) => s.split(' ').length > 2);
  const avg = sentences.reduce((n, s) => n + s.split(' ').length, 0) / Math.max(sentences.length, 1);
  if (avg >= LIMITS.sentence) warn(path, `average sentence ${avg.toFixed(1)} words (aim < ${LIMITS.sentence})`);

  rows.push({ path, title: title.length, desc: desc.length, density: density.toFixed(2), prose: proseCount, internal: internal.length, external: external.length, sentence: avg.toFixed(1) });
}

// ---------- site-wide ----------
for (const [t, ps] of titles) if (ps.length > 1) ps.forEach((p) => err(p, `duplicate title "${t}"`));
for (const [d, ps] of descs) if (ps.length > 1) ps.forEach((p) => err(p, 'duplicate meta description'));
const indexable = [...pages].filter(([, v]) => !v.noindex).map(([p]) => p);
for (const p of indexable) if (!LEGAL.has(p) && p !== '/' && !inbound.get(p)) warn(p, 'no in-content link from another page (only nav/footer)');

// robots.txt and sitemap
const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
if (!/^Sitemap:\s*https:\/\/\S+/m.test(robots)) err('/robots.txt', 'missing Sitemap line');
if (/^Disallow:\s*\/\s*$/m.test(robots)) err('/robots.txt', 'blocks the whole site');
const sitemapFiles = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const urls = sitemapFiles.flatMap((f) => [...readFileSync(join(DIST, f), 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]));
const inSitemap = new Set();
for (const u of urls) {
  const loc = u.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '';
  const p = loc.replace(SITE, '') || '/';
  inSitemap.add(p);
  if (!/<lastmod>\d{4}-\d{2}-\d{2}/.test(u)) err('/sitemap', `${p} without lastmod`);
  if (!pages.has(p)) err('/sitemap', `${p} listed but not built`);
  else if (pages.get(p).noindex) err('/sitemap', `${p} is noindex but listed`);
}
for (const p of indexable) if (p !== '/404' && !inSitemap.has(p)) err('/sitemap', `${p} missing from the sitemap`);

// External links must open (optional, needs network).
if (CHECK_EXTERNAL) {
  for (const url of externalLinks) {
    try {
      const res = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (seo-check)' } });
      if (res.status !== 200) err('/external', `${url} → ${res.status}`);
    } catch (e) {
      err('/external', `${url} → ${e.message}`);
    }
  }
}

// ---------- report ----------
console.log('page'.padEnd(52), 'title desc dens%  prose int ext sent');
for (const r of rows) console.log(r.path.padEnd(52), String(r.title).padStart(5), String(r.desc).padStart(4), r.density.padStart(5), String(r.prose).padStart(6), String(r.internal).padStart(3), String(r.external).padStart(3), r.sentence.padStart(4));
const print = (label, map) => {
  if (!map.size) return;
  console.log(`\n${label}`);
  for (const [p, list] of map) for (const m of list) console.log(`  ${p}: ${m}`);
};
print('WARNINGS', warnings);
print('ERRORS', errors);
const nErr = [...errors.values()].flat().length;
const nWarn = [...warnings.values()].flat().length;
console.log(`\n${indexable.length} indexable pages, ${pages.size - indexable.length} noindex · ${nErr} errors · ${nWarn} warnings${CHECK_EXTERNAL ? ` · ${externalLinks.size} external links opened` : ''}`);
process.exit(nErr ? 1 : 0);
