// Word search engine: seeded, deterministic, shared by server (static pages) and client (islands).

export interface DirOptions {
  horizontal: boolean;
  vertical: boolean;
  diagonal: boolean;
  reverse: boolean;
}

export type LevelKey = 'facil' | 'medio' | 'dificil';

export interface LevelConfig {
  label: string;
  size: number;
  count: number;
  dirs: DirOptions;
  description: string;
}

export const LEVELS: Record<LevelKey, LevelConfig> = {
  facil: {
    label: 'Fácil',
    size: 10,
    count: 8,
    dirs: { horizontal: true, vertical: true, diagonal: false, reverse: false },
    description: 'Grade 10×10, palavras na horizontal e na vertical.',
  },
  medio: {
    label: 'Médio',
    size: 12,
    count: 10,
    dirs: { horizontal: true, vertical: true, diagonal: true, reverse: false },
    description: 'Grade 12×12, com palavras também na diagonal.',
  },
  dificil: {
    label: 'Difícil',
    size: 15,
    count: 14,
    dirs: { horizontal: true, vertical: true, diagonal: true, reverse: true },
    description: 'Grade 15×15, 8 direções e palavras de trás para frente.',
  },
};

export interface Placement {
  word: string; // normalized letters, e.g. "MACA"
  display: string; // as written, e.g. "Maçã"
  r: number;
  c: number;
  dr: number;
  dc: number;
}

export interface Puzzle {
  size: number;
  grid: string[]; // one string per row
  placements: Placement[];
  unplaced: string[];
  seed: number;
  dirs: DirOptions;
  input: string[]; // original word list (lets share links rebuild the identical grid)
  title?: string;
  hints?: Record<string, string>;
}

/** Strip accents, spaces and punctuation: "Pão de queijo" -> "PAODEQUEIJO". */
export function normalizeWord(w: string): string {
  return w
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 2 ** 31);
}

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function directionsFor(o: DirOptions): Array<[number, number]> {
  const d: Array<[number, number]> = [];
  if (o.horizontal) d.push([0, 1]);
  if (o.vertical) d.push([1, 0]);
  if (o.diagonal) d.push([1, 1], [-1, 1]);
  if (o.reverse) {
    if (o.horizontal) d.push([0, -1]);
    if (o.vertical) d.push([-1, 0]);
    if (o.diagonal) d.push([-1, -1], [1, -1]);
  }
  return d.length ? d : [[0, 1]];
}

// Filler weighted by Portuguese letter frequency so grids look natural.
const FILL = 'AAAAAAAAAAAAAEEEEEEEEEEEOOOOOOOOOOSSSSSSRRRRRRIIIIIINNNNNDDDDDMMMMMUUUUUTTTTTCCCCLLLPPPVVGGHQBFZJXK';

export interface GenerateOptions {
  words: string[];
  size: number;
  dirs: DirOptions;
  seed: number;
  title?: string;
  hints?: Record<string, string>;
}

export function generatePuzzle(opts: GenerateOptions): Puzzle {
  const { size, dirs, seed } = opts;
  const rnd = mulberry32(seed);
  const directions = directionsFor(dirs);
  const cells: string[] = new Array(size * size).fill('');
  const placements: Placement[] = [];
  const unplaced: string[] = [];

  const seen = new Set<string>();
  const entries: Array<{ word: string; display: string }> = [];
  for (const raw of opts.words) {
    const display = raw.trim();
    const word = normalizeWord(display);
    if (word.length < 2 || seen.has(word)) continue;
    seen.add(word);
    if (word.length > size) {
      unplaced.push(display);
      continue;
    }
    entries.push({ word, display });
  }
  // Sort first so the result depends only on the word set (share links rebuild the same grid),
  // then place longest first for the best packing.
  entries.sort((a, b) => (a.word < b.word ? -1 : a.word > b.word ? 1 : 0));
  const ordered = shuffle(entries, rnd).sort((a, b) => b.word.length - a.word.length);

  for (const { word, display } of ordered) {
    let done = false;
    for (let attempt = 0; attempt < 500 && !done; attempt++) {
      const [dr, dc] = directions[Math.floor(rnd() * directions.length)];
      const r = Math.floor(rnd() * size);
      const c = Math.floor(rnd() * size);
      const er = r + dr * (word.length - 1);
      const ec = c + dc * (word.length - 1);
      if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
      let ok = true;
      for (let i = 0; i < word.length; i++) {
        const cur = cells[(r + dr * i) * size + (c + dc * i)];
        if (cur && cur !== word[i]) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      for (let i = 0; i < word.length; i++) cells[(r + dr * i) * size + (c + dc * i)] = word[i];
      placements.push({ word, display, r, c, dr, dc });
      done = true;
    }
    if (!done) unplaced.push(display);
  }

  for (let i = 0; i < cells.length; i++) {
    if (!cells[i]) cells[i] = FILL[Math.floor(rnd() * FILL.length)];
  }
  const grid: string[] = [];
  for (let r = 0; r < size; r++) grid.push(cells.slice(r * size, (r + 1) * size).join(''));

  // Word list shown in alphabetical order.
  placements.sort((a, b) => a.word.localeCompare(b.word));
  return { size, grid, placements, unplaced, seed, dirs, input: opts.words.slice(), title: opts.title, hints: opts.hints };
}

export interface BuildOptions {
  pool: string[];
  size: number;
  count: number;
  dirs: DirOptions;
  seed: number;
  title?: string;
  hints?: Record<string, string>;
}

/** Pick `count` words from a theme pool (that fit the grid) and generate a puzzle. */
export function buildPuzzle(o: BuildOptions): Puzzle {
  const rnd = mulberry32(o.seed ^ 0x9e3779b9);
  const fitting = o.pool.filter((w) => {
    const n = normalizeWord(w).length;
    return n >= 2 && n <= o.size;
  });
  const words = shuffle(fitting, rnd).slice(0, o.count);
  const p = generatePuzzle({ words, size: o.size, dirs: o.dirs, seed: o.seed, title: o.title, hints: o.hints });
  // Drop words that could not be placed instead of showing them in the list.
  return { ...p, unplaced: [] };
}

export function placementCells(p: Placement): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let i = 0; i < p.word.length; i++) out.push([p.r + p.dr * i, p.c + p.dc * i]);
  return out;
}

export function answerCellSet(puzzle: Puzzle): Set<string> {
  const s = new Set<string>();
  for (const p of puzzle.placements) for (const [r, c] of placementCells(p)) s.add(`${r},${c}`);
  return s;
}

// ---------- Share links (creator -> /jogar#...) ----------

export interface ShareData {
  t?: string; // title
  w: string[]; // words
  s: number; // size
  d: number; // direction bit mask
  x: number; // seed
  h?: Record<string, string>;
}

export function dirsToMask(d: DirOptions): number {
  return (d.horizontal ? 1 : 0) | (d.vertical ? 2 : 0) | (d.diagonal ? 4 : 0) | (d.reverse ? 8 : 0);
}

export function maskToDirs(m: number): DirOptions {
  return { horizontal: !!(m & 1), vertical: !!(m & 2), diagonal: !!(m & 4), reverse: !!(m & 8) };
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s: string): string {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
}

export function encodeShare(p: Puzzle): string {
  const data: ShareData = {
    t: p.title,
    w: p.input,
    s: p.size,
    d: dirsToMask(p.dirs),
    x: p.seed,
    h: p.hints,
  };
  return toBase64Url(JSON.stringify(data));
}

export function decodeShare(hash: string): Puzzle | null {
  try {
    const d = JSON.parse(fromBase64Url(hash.replace(/^#/, ''))) as ShareData;
    if (!Array.isArray(d.w) || typeof d.s !== 'number') return null;
    const size = Math.min(25, Math.max(6, Math.round(d.s)));
    return generatePuzzle({
      words: d.w.slice(0, 60).map(String),
      size,
      dirs: maskToDirs(d.d),
      seed: Number(d.x) >>> 0,
      title: d.t ? String(d.t).slice(0, 80) : undefined,
      hints: d.h,
    });
  } catch {
    return null;
  }
}
