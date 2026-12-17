// Generates every WebP illustration on the site from the real puzzle generator and word data.
// Run: node scripts/make-images.ts   (Node 23.6+ runs TypeScript directly)
//
// Output:
//   public/images/{paginas,temas,blog}/*.webp  (each also as -480.webp for small screens)
//   src/data/images.ts                          (src, alt and size of each page image)
import sharp from 'sharp';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { generatePuzzle, hashString, type DirOptions, type Puzzle } from '../src/lib/puzzle.ts';
import { THEMES, type Theme } from '../src/data/themes.ts';
import { GRADES, PORTUGUES_SETS, INGLES_SETS } from '../src/data/school.ts';

const W = 1200;
const H = 630;
const FONT = 'Arial, Helvetica, sans-serif';
const HV: DirOptions = { horizontal: true, vertical: true, diagonal: false, reverse: false };
const HVD: DirOptions = { horizontal: true, vertical: true, diagonal: true, reverse: false };
const ALL: DirOptions = { horizontal: true, vertical: true, diagonal: true, reverse: true };
const HL = ['#f6c453', '#7fd1b9', '#f59fb0', '#9cc3f5', '#c4a7f2', '#ffb26b', '#a8e07a', '#f28b82'];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- building blocks ----------

function puzzle(words: string[], size: number, dirs: DirOptions, key: string, count = words.length): Puzzle {
  return generatePuzzle({ words: words.slice(0, count), size, dirs, seed: hashString(key) });
}

/** Letter grid with optional answer highlights. Returns SVG for a box of `box`px at (x, y). */
function grid(p: Puzzle, x: number, y: number, box: number, o: { found?: number; paper?: string; ink?: string; pad?: number; bold?: boolean } = {}) {
  const pad = o.pad ?? box * 0.05;
  const cell = (box - pad * 2) / p.size;
  const cx = (c: number) => x + pad + c * cell + cell / 2;
  const cy = (r: number) => y + pad + r * cell + cell / 2;
  const found = Math.min(o.found ?? p.placements.length, p.placements.length);
  let s = `<rect x="${x}" y="${y}" width="${box}" height="${box}" rx="${Math.max(10, box * 0.04)}" fill="${o.paper ?? '#fffdf7'}"/>`;
  p.placements.slice(0, found).forEach((pl, i) => {
    const L = pl.word.length - 1;
    s += `<line x1="${cx(pl.c)}" y1="${cy(pl.r)}" x2="${cx(pl.c + pl.dc * L)}" y2="${cy(pl.r + pl.dr * L)}" stroke="${HL[i % HL.length]}" stroke-width="${cell * 0.78}" stroke-linecap="round" opacity="0.85"/>`;
  });
  p.grid.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      s += `<text x="${cx(c)}" y="${cy(r) + cell * 0.2}" font-family="${FONT}" font-size="${cell * 0.56}" font-weight="${o.bold === false ? 400 : 700}" text-anchor="middle" fill="${o.ink ?? '#22304a'}">${ch}</text>`;
    }),
  );
  return s;
}

/** Splits text into lines of at most `max` characters. */
function wrap(text: string, max: number) {
  const lines: string[] = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Background, kicker, two-tone title and subtitle on the left half. */
function frame(o: { bg: [string, string]; accent: string; kicker: string; title: string; sub?: string; body: string; titleMax?: number; lift?: number }) {
  const max = o.titleMax ?? 16;
  const lines = wrap(o.title, max).slice(0, 3);
  const fs = lines.length > 2 ? 46 : 56;
  const top = 250 - (lines.length - 1) * fs * 0.5 - (o.lift ?? 0);
  const title = lines
    .map((l, i) => `<text x="70" y="${top + i * fs * 1.12}" font-family="${FONT}" font-size="${fs}" font-weight="800" fill="${i === lines.length - 1 ? o.accent : '#fff'}">${esc(l)}</text>`)
    .join('');
  const subLines = o.sub ? wrap(o.sub, 36).slice(0, 3) : [];
  const subTop = top + lines.length * fs * 1.12 + 26;
  const sub = subLines.map((l, i) => `<text x="70" y="${subTop + i * 36}" font-family="${FONT}" font-size="27" fill="#eef3fb">${esc(l)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/></linearGradient>
<filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-opacity="0.22"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<circle cx="1130" cy="40" r="150" fill="#fff" opacity="0.07"/><circle cx="60" cy="620" r="190" fill="#fff" opacity="0.06"/>
<rect x="70" y="${top - fs - 40}" width="${Math.round(o.kicker.length * 15.5 + 40)}" height="40" rx="20" fill="#fff" opacity="0.18"/>
<text x="88" y="${top - fs - 13}" font-family="${FONT}" font-size="21" font-weight="700" fill="#fff" letter-spacing="1">${esc(o.kicker.toUpperCase())}</text>
${title}${sub}
${o.body}
</svg>`;
}

/** Printable A4 sheet mockup (ratio 1:1.414). */
function sheet(p: Puzzle, x: number, y: number, w: number, o: { title: string; answers?: boolean; rotate?: number }) {
  const h = w * 1.414;
  const g = w * 0.84;
  const gx = x + (w - g) / 2;
  const gy = y + w * 0.24;
  const words = p.placements.map((pl) => pl.display.toUpperCase());
  const cols = 3;
  const fs = w * 0.034;
  const list = words
    .map((wd, i) => `<text x="${gx + (i % cols) * (g / cols)}" y="${gy + g + w * 0.09 + Math.floor(i / cols) * fs * 1.6}" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="#22304a">${esc(wd)}</text>`)
    .join('');
  const rot = o.rotate ? ` transform="rotate(${o.rotate} ${x + w / 2} ${y + h / 2})"` : '';
  return `<g${rot} filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff"/>
<text x="${gx}" y="${y + w * 0.11}" font-family="${FONT}" font-size="${w * 0.055}" font-weight="800" fill="#13294b">${esc(o.title)}</text>
${o.answers ? `<rect x="${x + w - w * 0.34}" y="${y + w * 0.055}" width="${w * 0.27}" height="${w * 0.07}" rx="${w * 0.035}" fill="#e6f4ea"/><text x="${x + w - w * 0.205}" y="${y + w * 0.103}" font-family="${FONT}" font-size="${w * 0.036}" font-weight="700" text-anchor="middle" fill="#1e7a3c">GABARITO</text>` : `<text x="${gx}" y="${y + w * 0.17}" font-family="${FONT}" font-size="${w * 0.033}" fill="#6b7790">Nome: ________________  Data: ___/___</text>`}
<rect x="${gx - 2}" y="${gy - 2}" width="${g + 4}" height="${g + 4}" rx="8" fill="none" stroke="#22304a" stroke-width="2"/>
${grid(p, gx, gy, g, { found: o.answers ? 99 : 0, paper: '#fff' })}
${list}</g>`;
}

/** Rounded chip with text. */
function chip(x: number, y: number, text: string, o: { fill?: string; ink?: string; fs?: number } = {}) {
  const fs = o.fs ?? 24;
  const w = text.length * fs * 0.6 + fs * 1.4;
  return `<rect x="${x}" y="${y}" width="${w}" height="${fs * 1.8}" rx="${fs * 0.9}" fill="${o.fill ?? '#fff'}"/><text x="${x + w / 2}" y="${y + fs * 1.22}" font-family="${FONT}" font-size="${fs}" font-weight="700" text-anchor="middle" fill="${o.ink ?? '#13294b'}">${esc(text)}</text>`;
}

const GROUP_BG: Record<Theme['group'], [string, string, string]> = {
  infantil: ['#1f7a5a', '#2fa37a', '#ffe58a'],
  geral: ['#1e4e8c', '#2d6fc0', '#ffd27a'],
  sazonal: ['#b8325f', '#de5b7d', '#ffe58a'],
  religioso: ['#4c3f91', '#6c5ec7', '#ffe0a3'],
};

// ---------- image list ----------

interface Img {
  key: string;
  dir: 'paginas' | 'temas' | 'blog';
  alt: string;
  svg: string;
  /** Write into src/data/images.ts (pages); blog images are referenced from Markdown. */
  page?: boolean;
}
const IMGS: Img[] = [];
const add = (i: Img) => IMGS.push(i);

// 1) one per theme (20)
for (const t of THEMES) {
  const [b1, b2, ac] = GROUP_BG[t.group];
  const p = puzzle(t.words, 10, HVD, 'img-' + t.slug, 7);
  const label = t.label ? t.label.replace('Caça Palavras ', '') : `de ${t.name}`;
  add({
    key: 'tema-' + t.slug,
    dir: 'temas',
    page: true,
    alt: `Caça-palavras ${label} resolvido, com as palavras ${p.placements.map((x) => x.display).join(', ')} marcadas na grade`,
    svg: frame({
      bg: [b1, b2],
      accent: ac,
      kicker: 'Caça palavras',
      title: t.name,
      titleMax: 14,
      sub: t.season ?? t.blurb,
      body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>`,
    }),
  });
}

// 2) one per grade (4)
const GRADE_NOTE = ['só horizontal e vertical', 'horizontal e vertical', 'com diagonais', 'todas as direções'];
GRADES.forEach((g, i) => {
  const set = g.sets[0];
  const p = generatePuzzle({ words: set.words.slice(0, g.count), size: g.size, dirs: g.dirs, seed: hashString('img-' + g.slug) });
  add({
    key: 'serie-' + g.slug,
    dir: 'paginas',
    page: true,
    alt: `Caça-palavras do ${g.name} com grade ${g.size}×${g.size} e o tema ${set.name}, com as respostas destacadas`,
    svg: frame({
      bg: [['#1f7a5a', '#2d6fc0', '#c05621', '#6b46c1'][i], ['#38a169', '#4a8fe0', '#dd6b20', '#8b6be0'][i]],
      accent: '#ffe58a',
      kicker: `Grade ${g.size}×${g.size}`,
      title: `Caça palavras do ${g.name}`,
      titleMax: 13,
      sub: `Tema: ${set.name} · ${GRADE_NOTE[i]}`,
      body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>`,
    }),
  });
});

// 3) subject pages
{
  const set = PORTUGUES_SETS[0];
  const p = puzzle(set.words, 11, HVD, 'img-portugues', 8);
  add({
    key: 'portugues',
    dir: 'paginas',
    page: true,
    alt: `Caça-palavras de português com ${set.name.toLowerCase()} como ${p.placements.slice(0, 3).map((x) => x.display).join(', ')}, com as respostas marcadas`,
    svg: frame({ bg: ['#9b2c2c', '#c53030'], accent: '#ffe58a', kicker: 'Português', title: 'Gramática e ortografia', sub: `Exemplo: ${set.name}`, body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>` }),
  });
}
{
  const set = INGLES_SETS[0];
  const p = puzzle(set.words, 10, HV, 'img-ingles', 7);
  const pairs = p.placements.slice(0, 5).map((pl, i) => `<text x="70" y="${370 + i * 40}" font-family="${FONT}" font-size="26" fill="#fff"><tspan font-weight="800">${esc(pl.display.toUpperCase())}</tspan> = ${esc(set.hints?.[pl.display] ?? '')}</text>`).join('');
  add({
    key: 'ingles',
    dir: 'paginas',
    page: true,
    alt: `Caça-palavras em inglês de cores com tradução: ${p.placements.slice(0, 5).map((pl) => `${pl.display} = ${set.hints?.[pl.display] ?? ''}`).join(', ')}`,
    svg: frame({ bg: ['#234e8c', '#c53030'], accent: '#ffe58a', kicker: 'Inglês', title: 'Palavras com tradução', lift: 60, body: `${pairs}<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>` }),
  });
}

// 4) level pages
const animals = THEMES.find((t) => t.slug === 'animais')!;
const mixed = THEMES.flatMap((t) => t.words.slice(0, 4));
{
  const p = puzzle(animals.words, 10, HV, 'img-facil', 8);
  add({ key: 'facil', dir: 'paginas', page: true, alt: 'Caça-palavras fácil 10×10 com letras grandes e palavras de animais na horizontal e na vertical', svg: frame({ bg: ['#1f7a5a', '#38a169'], accent: '#ffe58a', kicker: 'Nível fácil', title: 'Letras grandes', sub: 'Palavras só na horizontal e na vertical', body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>` }) });
}
{
  const p = puzzle(mixed, 15, ALL, 'img-dificil', 14);
  add({ key: 'dificil', dir: 'paginas', page: true, alt: 'Caça-palavras difícil 15×15 com palavras nas 8 direções, inclusive de trás para frente, com as respostas marcadas', svg: frame({ bg: ['#1a202c', '#2d3748'], accent: '#f6ad55', kicker: 'Nível difícil', title: '8 direções, 15×15', sub: 'Diagonais e palavras de trás para frente', body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>` }) });
}
{
  const p = puzzle(animals.words, 8, HV, 'img-infantil', 6);
  add({ key: 'infantil', dir: 'paginas', page: true, alt: 'Caça-palavras infantil 8×8 com animais e cores alegres, com as palavras encontradas marcadas', svg: frame({ bg: ['#dd6b20', '#ed8936'], accent: '#fffbd6', kicker: 'Para crianças', title: 'Caça palavras infantil', sub: 'Grades pequenas e temas que as crianças conhecem', body: `<g filter="url(#sh)">${grid(p, 680, 85, 460, { paper: '#fffbea' })}</g>` }) });
}

// 5) printable pages: A4 sheet mockups
{
  const natal = THEMES.find((t) => t.slug === 'natal')!;
  const a = puzzle(natal.words, 10, HVD, 'img-print-a', 9);
  const b = puzzle(animals.words, 10, HV, 'img-print-b', 9);
  add({ key: 'imprimir', dir: 'paginas', page: true, alt: 'Duas folhas A4 de caça-palavras para imprimir, uma de Natal e uma de animais, com espaço para nome e data', svg: frame({ bg: ['#1e4e8c', '#2d6fc0'], accent: '#ffd27a', kicker: 'PDF A4 grátis', title: 'Folhas para imprimir', sub: 'Com nome, data e gabarito', body: sheet(b, 820, 70, 290, { title: 'Animais', rotate: 6 }) + sheet(a, 640, 110, 290, { title: 'Natal', rotate: -5 }) }) });
}
{
  const p = puzzle(mixed, 15, ALL, 'img-print-dificil', 12);
  add({ key: 'imprimir-dificil', dir: 'paginas', page: true, alt: 'Folha de caça-palavras difícil para imprimir ao lado do gabarito com todas as respostas marcadas', svg: frame({ bg: ['#1a202c', '#2d3748'], accent: '#f6ad55', kicker: 'Imprimir', title: 'Difícil com gabarito', sub: 'A folha e as respostas em páginas separadas', body: sheet(p, 640, 100, 285, { title: 'Difícil', rotate: -4 }) + sheet(p, 860, 80, 285, { title: 'Difícil', answers: true, rotate: 4 }) }) });
}

// 6) generator page: word list -> grid
{
  const words = ['Escola', 'Lápis', 'Caderno', 'Borracha', 'Régua', 'Mochila'];
  const p = puzzle(words, 9, HVD, 'img-criar');
  const list = words.map((w, i) => `<text x="${688}" y="${190 + i * 44}" font-family="${FONT}" font-size="26" fill="#22304a">${esc(w)}</text>`).join('');
  add({
    key: 'criar',
    dir: 'paginas',
    page: true,
    alt: 'Gerador de caça-palavras: uma lista de palavras de material escolar vira uma grade pronta com as respostas marcadas',
    svg: frame({
      bg: ['#c05621', '#dd6b20'],
      accent: '#fffbd6',
      kicker: 'Gerador grátis',
      title: 'Suas palavras, sua grade',
      sub: 'Digite a lista e imprima ou compartilhe',
      body: `<g filter="url(#sh)"><rect x="660" y="110" width="200" height="380" rx="16" fill="#fff"/><text x="688" y="150" font-family="${FONT}" font-size="20" font-weight="700" fill="#6b7790">PALAVRAS</text>${list}</g>
<path d="M878 300 h40 m-14 -14 l14 14 l-14 14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g filter="url(#sh)">${grid(p, 935, 165, 230)}</g>`,
    }),
  });
}

// 7) theme index: four mini grids
{
  const picks = ['natal', 'festa-junina', 'animais', 'frutas'].map((s) => THEMES.find((t) => t.slug === s)!);
  let body = '';
  picks.forEach((t, i) => {
    const x = 660 + (i % 2) * 255;
    const y = 50 + Math.floor(i / 2) * 275;
    body += `<g filter="url(#sh)">${grid(puzzle(t.words, 7, HV, 'img-idx-' + t.slug, 4), x, y, 225)}</g>${chip(x + 10, y + 228, t.name, { fs: 18, fill: '#13294b', ink: '#fff' })}`;
  });
  add({ key: 'temas', dir: 'paginas', page: true, alt: 'Quatro caça-palavras de temas diferentes: Natal, Festa Junina, Animais e Frutas', svg: frame({ bg: ['#2c5282', '#2b6cb0'], accent: '#ffd27a', kicker: '20 temas', title: 'Um tema para cada ocasião', sub: 'Datas comemorativas, escola e diversão', body }) });
}

// 8) home: game in progress
{
  const p = puzzle(mixed, 10, HVD, 'img-home', 8);
  const done = 5;
  const stats = `${chip(680, 50, '0:42', { fs: 22 })}${chip(800, 50, `${done}/${p.placements.length} palavras`, { fs: 22 })}`;
  add({ key: 'home', dir: 'paginas', page: true, alt: `Partida de caça-palavras online em andamento: ${done} de ${p.placements.length} palavras encontradas em 42 segundos`, svg: frame({ bg: ['#1e4e8c', '#2d6fc0'], accent: '#ffd27a', kicker: 'Jogue online', title: 'Arraste e encontre', sub: 'No celular, no tablet ou no computador', body: `${stats}<g filter="url(#sh)">${grid(p, 680, 120, 440, { found: done })}</g>` }) });
}

// 9) about
{
  const icons = [
    ['Grátis', `<rect x="-34" y="-26" width="68" height="52" rx="8" fill="none" stroke="#fff" stroke-width="7"/><path d="M-14 0 h28 M0 -14 v28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],
    ['Imprimir', `<rect x="-36" y="-10" width="72" height="34" rx="8" fill="#fff"/><rect x="-22" y="-34" width="44" height="26" fill="none" stroke="#fff" stroke-width="6"/><rect x="-22" y="12" width="44" height="26" fill="#ffd27a"/>`],
    ['Celular', `<rect x="-22" y="-38" width="44" height="76" rx="9" fill="none" stroke="#fff" stroke-width="7"/><circle cx="0" cy="26" r="5" fill="#fff"/>`],
  ];
  const body = icons.map(([label, g], i) => `<g transform="translate(${740 + i * 150} 300)"><circle r="62" fill="#fff" opacity="0.14"/>${g}</g><text x="${740 + i * 150}" y="410" font-family="${FONT}" font-size="24" font-weight="700" text-anchor="middle" fill="#fff">${label}</text>`).join('');
  add({ key: 'sobre', dir: 'paginas', page: true, alt: 'Ícones de grátis, impressão e celular: o Caça Palavras Online funciona sem cadastro em qualquer aparelho', svg: frame({ bg: ['#1e4e8c', '#2d6fc0'], accent: '#ffd27a', kicker: 'Sobre o site', title: 'Feito para jogar e ensinar', sub: 'Sem cadastro e sem instalar nada', body }) });
}

// ---------- blog: covers (5) ----------
const COVERS: Array<[string, [string, string], string, string, string, string]> = [
  ['como-jogar-caca-palavras', ['#1e4e8c', '#2b6cb0'], '#f6c453', 'Dicas', 'Como jogar caça palavras', 'Regras e 10 dicas para achar as palavras'],
  ['caca-palavras-na-alfabetizacao', ['#2f855a', '#38a169'], '#faf089', 'Educação', 'Caça palavras na alfabetização', 'Atividades do 1º ao 4º ano'],
  ['caca-palavras-para-idosos', ['#6b46c1', '#805ad5'], '#fbd38d', 'Bem-estar', 'Caça palavras para idosos', 'Letras grandes e muito conforto'],
  ['como-criar-caca-palavras', ['#c05621', '#dd6b20'], '#fefcbf', 'Passo a passo', 'Como criar um caça palavras', 'Grátis, para imprimir ou jogar online'],
  ['calendario-caca-palavras-datas-comemorativas', ['#b83280', '#d53f8c'], '#fefcbf', 'Calendário', 'Datas comemorativas', 'Um caça palavras para cada mês'],
];
for (const [slug, bg, accent, kicker, title, sub] of COVERS) {
  const p = puzzle(mixed, 9, HVD, 'cover-' + slug, 6);
  add({ key: slug, dir: 'blog', alt: '', svg: frame({ bg, accent, kicker, title, sub, body: `<g filter="url(#sh)">${grid(p, 680, 85, 460)}</g>` }) });
}

// ---------- blog: illustrations inside the articles (12) ----------
const plain = (inner: string, bg = '#f4f7fb') => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-opacity="0.16"/></filter></defs><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</svg>`;
const caption = (x: number, y: number, t: string, o: { fs?: number; fill?: string; anchor?: string; weight?: number } = {}) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${o.fs ?? 26}" font-weight="${o.weight ?? 700}" text-anchor="${o.anchor ?? 'middle'}" fill="${o.fill ?? '#13294b'}">${esc(t)}</text>`;

// como jogar: 8 directions
{
  const dirs: Array<[number, number, string]> = [[0, 1, 'direita'], [1, 1, ''], [1, 0, 'baixo'], [1, -1, ''], [0, -1, 'esquerda'], [-1, -1, ''], [-1, 0, 'cima'], [-1, 1, '']];
  const CX = 820;
  const CY = 330;
  let s = `<circle cx="${CX}" cy="${CY}" r="58" fill="#1e4e8c"/>${caption(CX, CY + 22, 'A', { fs: 60, fill: '#fff' })}`;
  dirs.forEach(([dr, dc, label], i) => {
    const x2 = CX + dc * 185;
    const y2 = CY + dr * 185;
    const x1 = CX + dc * 76;
    const y1 = CY + dr * 76;
    const ang = Math.atan2(dr, dc);
    const ah = (a: number) => `${x2 - 26 * Math.cos(ang + a)},${y2 - 26 * Math.sin(ang + a)}`;
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${HL[i]}" stroke-width="14" stroke-linecap="round"/><polygon points="${x2},${y2} ${ah(0.5)} ${ah(-0.5)}" fill="${HL[i]}"/>`;
    if (label) s += caption(CX + dc * 262, CY + dr * 232 + 9, label, { fs: 26 });
  });
  s += caption(70, 240, 'As 8 direções', { fs: 44, anchor: 'start' }) + caption(70, 296, 'do caça palavras', { fs: 44, anchor: 'start', fill: '#2b6cb0' }) + caption(70, 360, 'Fácil: só para a direita e para baixo.', { fs: 24, anchor: 'start', weight: 400, fill: '#4a5672' }) + caption(70, 396, 'Difícil: todas, até de trás para frente.', { fs: 24, anchor: 'start', weight: 400, fill: '#4a5672' });
  add({ key: 'blog-direcoes', dir: 'blog', alt: 'Diagrama com as 8 direções em que as palavras podem aparecer: direita, esquerda, cima, baixo e as quatro diagonais', svg: plain(s) });
}
// como jogar: first-letter strategy
{
  const p = puzzle(['Jabuticaba', 'Caju', 'Coco', 'Uva', 'Pera'], 10, HVD, 'img-letra', 5);
  const pad = 460 * 0.05;
  const cell = (460 - pad * 2) / 10;
  let rings = '';
  p.grid.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'J') rings += `<circle cx="${600 + pad + c * cell + cell / 2}" cy="${90 + pad + r * cell + cell / 2}" r="${cell * 0.46}" fill="none" stroke="#e53e3e" stroke-width="4"/>`; }));
  const s = `<g filter="url(#sh)">${grid(p, 600, 90, 460, { found: 1 })}</g>${rings}` + caption(70, 220, 'Procure a', { fs: 40, anchor: 'start' }) + caption(70, 272, 'primeira letra', { fs: 40, anchor: 'start', fill: '#c53030' }) + caption(70, 330, 'Ache todos os J e veja', { fs: 26, anchor: 'start', weight: 400, fill: '#4a5672' }) + caption(70, 366, 'qual deles começa JABUTICABA.', { fs: 26, anchor: 'start', weight: 400, fill: '#4a5672' });
  add({ key: 'blog-primeira-letra', dir: 'blog', alt: 'Grade de caça-palavras com todas as letras J circuladas em vermelho e a palavra JABUTICABA encontrada a partir de uma delas', svg: plain(s) });
}
// como jogar: easy vs hard
{
  const a = puzzle(animals.words, 10, HV, 'img-cmp-a', 7);
  const b = puzzle(mixed, 15, ALL, 'img-cmp-b', 14);
  const s = `<g filter="url(#sh)">${grid(a, 110, 120, 420)}</g><g filter="url(#sh)">${grid(b, 670, 120, 420)}</g>` + caption(320, 80, 'Fácil · 10×10', { fs: 30 }) + caption(880, 80, 'Difícil · 15×15', { fs: 30 }) + caption(320, 590, 'Só horizontal e vertical', { fs: 24, weight: 400, fill: '#4a5672' }) + caption(880, 590, '8 direções e palavras invertidas', { fs: 24, weight: 400, fill: '#4a5672' });
  add({ key: 'blog-facil-dificil', dir: 'blog', alt: 'Comparação entre um caça-palavras fácil 10×10 e um difícil 15×15 com palavras em todas as direções', svg: plain(s) });
}
// alfabetização: grid size per grade
{
  let s = caption(600, 70, 'Tamanho de grade por série', { fs: 34 });
  GRADES.forEach((g, i) => {
    const box = 200 + i * 30;
    const x = 50 + [0, 240, 510, 810][i];
    const y = 500 - box;
    const p = generatePuzzle({ words: g.sets[0].words.slice(0, g.count), size: g.size, dirs: g.dirs, seed: hashString('img-alfa-' + g.slug) });
    s += `<g filter="url(#sh)">${grid(p, x, y, box, { found: 0 })}</g>` + caption(x + box / 2, 540, g.name, { fs: 28 }) + caption(x + box / 2, 575, `${g.size}×${g.size}`, { fs: 22, weight: 400, fill: '#4a5672' });
  });
  add({ key: 'blog-grades-por-serie', dir: 'blog', alt: 'Quatro grades de caça-palavras lado a lado: 8×8 no 1º ano, 10×10 no 2º, 12×12 no 3º e 14×14 no 4º ano', svg: plain(s) });
}
// alfabetização: syllables activity
{
  const words = ['Bola', 'Casa', 'Pato', 'Sapo', 'Dado', 'Gato'];
  const syl = ['BO-LA', 'CA-SA', 'PA-TO', 'SA-PO', 'DA-DO', 'GA-TO'];
  const p = puzzle(words, 8, HV, 'img-silabas');
  const chips = syl.map((t, i) => chip(70 + (i % 2) * 190, 250 + Math.floor(i / 2) * 70, t, { fs: 26, fill: HL[i] })).join('');
  const s = caption(70, 120, 'Depois do jogo:', { fs: 36, anchor: 'start' }) + caption(70, 170, 'separe as sílabas', { fs: 36, anchor: 'start', fill: '#2f855a' }) + chips + `<g filter="url(#sh)">${grid(p, 640, 90, 460)}</g>`;
  add({ key: 'blog-silabas', dir: 'blog', alt: 'Caça-palavras com palavras de duas sílabas e as mesmas palavras separadas em sílabas: BO-LA, CA-SA, PA-TO, SA-PO, DA-DO e GA-TO', svg: plain(s) });
}
// idosos: small vs large letters
{
  const p = puzzle(mixed, 8, HV, 'img-idoso', 5);
  const s = `<g filter="url(#sh)">${grid(p, 120, 210, 260, { found: 0, bold: false })}</g><g filter="url(#sh)">${grid(p, 600, 80, 480, { found: 0 })}</g>` + caption(250, 170, 'Letra pequena', { fs: 28, fill: '#718096' }) + caption(840, 600, 'Letra grande e em negrito: muito mais fácil', { fs: 26 }) + `<path d="M410 340 h140 m-20 -20 l20 20 l-20 20" stroke="#6b46c1" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  add({ key: 'blog-letra-grande', dir: 'blog', alt: 'A mesma grade de caça-palavras com letra pequena e com letra grande em negrito, mostrando como a letra grande facilita a leitura', svg: plain(s) });
}
// idosos: printed large-print sheet
{
  const p = puzzle(mixed, 8, HV, 'img-idoso-folha', 8);
  const s = sheet(p, 650, 40, 380, { title: 'Letras grandes' }) + caption(70, 220, 'Imprima em A4', { fs: 40, anchor: 'start' }) + caption(70, 272, 'grade pequena,', { fs: 40, anchor: 'start', fill: '#6b46c1' }) + caption(70, 324, 'letra grande', { fs: 40, anchor: 'start', fill: '#6b46c1' }) + caption(70, 380, 'Use o nível fácil ou crie uma grade 8×8.', { fs: 24, anchor: 'start', weight: 400, fill: '#4a5672' });
  add({ key: 'blog-folha-letra-grande', dir: 'blog', alt: 'Folha A4 de caça-palavras com grade 8×8 e letras grandes, pronta para imprimir', svg: plain(s) });
}
// criar: step 1 list -> grid
{
  const words = ['Sol', 'Lua', 'Terra', 'Marte', 'Vênus', 'Saturno'];
  const p = puzzle(words, 9, HVD, 'img-passo1');
  const list = words.map((w, i) => `<text x="130" y="${210 + i * 52}" font-family="${FONT}" font-size="30" fill="#22304a">${esc(w)}</text>`).join('');
  const s = `<g filter="url(#sh)"><rect x="100" y="110" width="320" height="460" rx="18" fill="#fff"/></g>${caption(130, 160, 'Suas palavras', { fs: 24, anchor: 'start', fill: '#6b7790' })}${list}<path d="M460 340 h110 m-22 -22 l22 22 l-22 22" stroke="#dd6b20" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g filter="url(#sh)">${grid(p, 620, 110, 460)}</g>${caption(600, 70, 'Digite a lista e a grade fica pronta', { fs: 32 })}`;
  add({ key: 'blog-lista-para-grade', dir: 'blog', alt: 'Uma lista com seis planetas digitada no gerador vira uma grade de caça-palavras 9×9 com as palavras escondidas', svg: plain(s) });
}
// criar: direction options
{
  const opts: Array<[string, boolean]> = [['Horizontal →', true], ['Vertical ↓', true], ['Diagonal ↘', true], ['De trás para frente ←', false]];
  const boxes = opts.map(([t, on], i) => `<rect x="100" y="${170 + i * 90}" width="46" height="46" rx="10" fill="${on ? '#dd6b20' : '#fff'}" stroke="#dd6b20" stroke-width="4"/>${on ? `<path d="M110 ${193 + i * 90} l10 10 l18 -20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${caption(170, 203 + i * 90, t, { fs: 30, anchor: 'start', weight: on ? 700 : 400 })}`).join('');
  const p = puzzle(['Sol', 'Lua', 'Terra', 'Marte', 'Vênus', 'Saturno'], 9, HVD, 'img-passo3');
  const s = caption(100, 110, 'Escolha as direções', { fs: 34, anchor: 'start' }) + boxes + `<g filter="url(#sh)">${grid(p, 640, 90, 460)}</g>`;
  add({ key: 'blog-direcoes-gerador', dir: 'blog', alt: 'Opções de direção do gerador com horizontal, vertical e diagonal marcadas e de trás para frente desmarcada, ao lado da grade gerada', svg: plain(s) });
}
// criar: sheet + answer key
{
  const p = puzzle(['Sol', 'Lua', 'Terra', 'Marte', 'Vênus', 'Saturno', 'Júpiter'], 10, HVD, 'img-passo5');
  const s = sheet(p, 230, 40, 360, { title: 'Planetas', rotate: -3 }) + sheet(p, 630, 40, 360, { title: 'Planetas', answers: true, rotate: 3 });
  add({ key: 'blog-folha-e-gabarito', dir: 'blog', alt: 'Folha de caça-palavras dos planetas para imprimir e, ao lado, o gabarito com as respostas marcadas', svg: plain(s, '#fdf3ea') });
}
// calendário: months
{
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const ev: Record<number, string> = { 1: 'Carnaval', 3: 'Páscoa', 4: 'Dia das Mães', 5: 'Festa Junina', 7: 'Folclore', 11: 'Natal' };
  let s = caption(600, 70, 'Um tema para cada época do ano', { fs: 34 });
  months.forEach((m, i) => {
    const x = 90 + (i % 6) * 175;
    const y = 120 + Math.floor(i / 6) * 240;
    const on = i in ev;
    s += `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="150" height="200" rx="16" fill="${on ? '#d53f8c' : '#fff'}"/></g>${caption(x + 75, y + 60, m, { fs: 36, fill: on ? '#fff' : '#a0aec0' })}`;
    if (on) wrap(ev[i], 10).forEach((l, k) => (s += caption(x + 75, y + 120 + k * 30, l, { fs: 22, fill: '#fff' })));
  });
  add({ key: 'blog-calendario', dir: 'blog', alt: 'Calendário com os meses que têm caça-palavras temático: fevereiro Carnaval, abril Páscoa, maio Dia das Mães, junho Festa Junina, agosto Folclore e dezembro Natal', svg: plain(s) });
}
// calendário: three seasonal grids
{
  const picks = ['carnaval', 'festa-junina', 'natal'].map((sl) => THEMES.find((t) => t.slug === sl)!);
  let s = '';
  picks.forEach((t, i) => {
    const x = 70 + i * 370;
    s += `<g filter="url(#sh)">${grid(puzzle(t.words, 9, HV, 'img-cal-' + t.slug, 5), x, 90, 320)}</g>` + caption(x + 160, 470, t.name, { fs: 30 }) + caption(x + 160, 506, t.season ?? '', { fs: 20, weight: 400, fill: '#4a5672' });
  });
  add({ key: 'blog-temas-sazonais', dir: 'blog', alt: 'Três caça-palavras temáticos lado a lado: Carnaval, Festa Junina e Natal', svg: plain(s, '#fdf0f6') });
}

// ---------- render ----------
for (const d of ['paginas', 'temas', 'blog']) mkdirSync(`public/images/${d}`, { recursive: true });
mkdirSync('public/og', { recursive: true });
let bytes = 0;
for (const i of IMGS) {
  const svg = Buffer.from(i.svg);
  const base = `public/images/${i.dir}/${i.key}`;
  const big = await sharp(svg).resize(i.dir === 'blog' ? 1200 : 960).webp({ quality: 78 }).toFile(`${base}.webp`);
  const small = await sharp(svg).resize(480).webp({ quality: 74 }).toFile(`${base}-480.webp`);
  bytes += big.size + small.size;
  // Share image for WhatsApp/Facebook: 1200×630 JPG (page images and post covers are drawn at 1.905:1).
  const postCover = i.dir === 'blog' && existsSync(`src/content/blog/${i.key}.md`);
  if ((i.page && i.dir !== 'blog') || postCover) await sharp(svg).resize(1200, 630, { fit: 'cover' }).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/${i.key}.jpg`);
}

const manifest = Object.fromEntries(
  IMGS.filter((i) => i.page).map((i) => [i.key, { src: `/images/${i.dir}/${i.key}.webp`, small: `/images/${i.dir}/${i.key}-480.webp`, ...(i.dir !== 'blog' && { og: `/og/${i.key}.jpg` }), alt: i.alt }]),
);
writeFileSync(
  'src/data/images.ts',
  `// Generated by scripts/make-images.ts — do not edit by hand.\nexport interface SiteImage {\n  src: string;\n  small: string;\n  og?: string;\n  alt: string;\n}\n\nexport const IMAGES: Record<string, SiteImage> = ${JSON.stringify(manifest, null, 2)};\n`,
);

function logoSvg(size: number) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="${size}" height="${size}"><rect width="180" height="180" fill="#1e4e8c"/><rect x="22" y="22" width="136" height="136" rx="26" fill="#f2a33a"/><text x="90" y="116" font-family="${FONT}" font-size="72" font-weight="800" text-anchor="middle" fill="#13294b">CP</text></svg>`;
}

// Phone home-screen icon (iOS requires PNG).
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#1e4e8c"/><rect x="22" y="22" width="136" height="136" rx="26" fill="#f2a33a"/><text x="90" y="116" font-family="${FONT}" font-size="72" font-weight="800" text-anchor="middle" fill="#13294b">CP</text></svg>`)).png().toFile('public/apple-touch-icon.png');

// favicon.ico (48×48, PNG inside an ICO container) for Google's results favicon and old browsers.
{
  const png = await sharp(Buffer.from(logoSvg(48))).png().toBuffer();
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  writeFileSync('public/favicon.ico', Buffer.concat([head, png]));
}

// Square logo for Google (Organization and article publisher), at least 112×112.
await sharp(Buffer.from(logoSvg(512))).png().toFile('public/logo.png');
await sharp(Buffer.from(logoSvg(192))).png().toFile('public/icon-192.png');

console.log(`${IMGS.length} imagens (${IMGS.filter((i) => i.dir === 'temas').length} temas, ${IMGS.filter((i) => i.dir === 'paginas').length} páginas, ${IMGS.filter((i) => i.dir === 'blog').length} blog) · ${(bytes / 1024).toFixed(0)} KB no total`);
