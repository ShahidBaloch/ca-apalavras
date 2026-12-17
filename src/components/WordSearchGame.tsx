import { useEffect, useRef, useState } from 'preact/hooks';
import {
  buildPuzzle,
  LEVELS,
  randomSeed,
  type DirOptions,
  type LevelKey,
  type Puzzle,
} from '../lib/puzzle';
import { Grid, Words } from './Sheet';

export interface ThemeOption {
  slug: string;
  name: string;
  words: string[];
  hints?: Record<string, string>;
}

interface Props {
  initial: Puzzle;
  /** Starting level. */
  level?: LevelKey;
  /** Show a level switch when more than one is given. */
  levels?: LevelKey[];
  /** Show a theme selector when more than one is given. */
  themes?: ThemeOption[];
  theme?: string;
  /** Overrides for pages with their own grid rules (school grades). */
  size?: number;
  count?: number;
  dirs?: DirOptions;
  /** Shared/custom puzzle: "new game" reshuffles the same words. */
  fixedWords?: boolean;
  /** Start with larger letters (kids page). */
  big?: boolean;
  printHref?: string;
  printLabel?: string;
  /** Offer the "Desafio do dia": one grid per day, the same for every player. */
  daily?: boolean;
}

type Cell = [number, number];
interface Found {
  word: string;
  a: Cell;
  b: Cell;
  color: string;
}

const COLORS = ['#f6ad55', '#68d391', '#63b3ed', '#f687b3', '#b794f4', '#fc8181', '#4fd1c5', '#faf089', '#90cdf4', '#fbb6ce'];
const FONT_KEY = 'cp-font-scale';
const DAILY_PREFIX = 'cp-desafio-';

/** Today's date in Brazil (YYYY-MM-DD), so everyone shares the same daily grid. */
function todayKey(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
}

function hashKey(key: string): number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  return (h >>> 0) % 2 ** 31;
}

function brDate(key: string) {
  const [, m, d] = key.split('-');
  return `${d}/${m}`;
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/** Snap a drag from a to b onto the nearest of the 8 directions, clamped to the grid. */
function snap(a: Cell, b: Cell, n: number): Cell {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  if (dr === 0 && dc === 0) return a;
  const k = Math.round(Math.atan2(dr, dc) / (Math.PI / 4));
  const ur = Math.round(Math.sin((k * Math.PI) / 4));
  const uc = Math.round(Math.cos((k * Math.PI) / 4));
  let len = Math.max(Math.abs(dr), Math.abs(dc));
  while (len > 0) {
    const r = a[0] + ur * len;
    const c = a[1] + uc * len;
    if (r >= 0 && r < n && c >= 0 && c < n) return [r, c];
    len--;
  }
  return a;
}

function lineCells(a: Cell, b: Cell): Cell[] {
  const dr = Math.sign(b[0] - a[0]);
  const dc = Math.sign(b[1] - a[1]);
  const len = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
  const out: Cell[] = [];
  for (let i = 0; i <= len; i++) out.push([a[0] + dr * i, a[1] + dc * i]);
  return out;
}

export default function WordSearchGame(props: Props) {
  const levels = props.levels ?? [];
  const themes = props.themes ?? [];
  const [level, setLevel] = useState<LevelKey>(props.level ?? 'medio');
  const [theme, setTheme] = useState<string>(props.theme ?? themes[0]?.slug ?? '');
  const [puzzle, setPuzzle] = useState<Puzzle>(props.initial);
  const [found, setFound] = useState<Found[]>([]);
  const [anchor, setAnchor] = useState<Cell | null>(null);
  const [hover, setHover] = useState<Cell | null>(null);
  const [wrong, setWrong] = useState(false);
  const [hint, setHint] = useState<Cell | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [scale, setScale] = useState(props.big ? 1.15 : 1);
  const [announce, setAnnounce] = useState('');
  const [doneHidden, setDoneHidden] = useState(false);
  const [dailyKey, setDailyKey] = useState<string | null>(null);
  const [dailyBest, setDailyBest] = useState<number | null>(null);
  const [cursor, setCursorState] = useState<Cell | null>(null);
  // Ref mirrors the cursor so fast key repeats always start from the latest cell.
  const cursorRef = useRef<Cell | null>(null);
  const setCursor = (c: Cell | null) => {
    cursorRef.current = c;
    setCursorState(c);
  };

  const gridRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ active: boolean; moved: boolean; anchor: Cell | null; tapMode: boolean }>({
    active: false,
    moved: false,
    anchor: null,
    tapMode: false,
  });

  const n = puzzle.size;
  const total = puzzle.placements.length;
  const done = total > 0 && found.length === total;

  // Restore preferred letter size.
  // When the last word is found, put keyboard focus on "Jogar outro" (only if the
  // player was using the grid, so a pointer player's page does not jump).
  const doneBtnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (done && document.activeElement === gridRef.current) doneBtnRef.current?.focus();
  }, [done]);

  useEffect(() => {
    const saved = Number(localStorage.getItem(FONT_KEY));
    if (saved >= 0.8 && saved <= 1.5) setScale(saved);
  }, []);

  // Open the daily challenge straight from a link (#desafio-do-dia).
  useEffect(() => {
    if (!props.daily) return;
    const check = () => {
      if (location.hash !== '#desafio-do-dia') return;
      startDaily();
      gridRef.current?.scrollIntoView({ block: 'center' });
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  // Keep the best time of today's challenge on this device.
  useEffect(() => {
    if (!done || !dailyKey) return;
    const k = DAILY_PREFIX + dailyKey;
    const prev = Number(localStorage.getItem(k)) || 0;
    const best = prev > 0 ? Math.min(prev, elapsed) : elapsed;
    localStorage.setItem(k, String(best));
    setDailyBest(best);
  }, [done]);

  // Timer.
  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [done, puzzle]);

  function changeScale(delta: number) {
    setScale((cur) => {
      const next = Math.min(1.5, Math.max(0.8, Math.round((cur + delta) * 100) / 100));
      localStorage.setItem(FONT_KEY, String(next));
      return next;
    });
  }

  function newGame(nextLevel = level, nextTheme = theme) {
    const conf = LEVELS[nextLevel];
    const t = themes.find((x) => x.slug === nextTheme);
    let p: Puzzle;
    if (props.fixedWords) {
      p = buildPuzzle({
        pool: puzzle.input,
        size: puzzle.size,
        count: puzzle.input.length,
        dirs: puzzle.dirs,
        seed: randomSeed(),
        title: puzzle.title,
        hints: puzzle.hints,
      });
    } else {
      p = buildPuzzle({
        pool: t?.words ?? puzzle.input,
        size: props.size ?? conf.size,
        count: props.count ?? conf.count,
        dirs: props.dirs ?? conf.dirs,
        seed: randomSeed(),
        title: t?.name ?? puzzle.title,
        hints: t?.hints ?? puzzle.hints,
      });
    }
    setDailyKey(null);
    resetWith(p);
  }

  function startDaily() {
    const key = todayKey();
    const pool = themes.filter((t) => t.slug !== 'todos');
    const seed = hashKey(key);
    const t = pool.length ? pool[seed % pool.length] : undefined;
    const conf = LEVELS.medio;
    const p = buildPuzzle({
      pool: t?.words ?? puzzle.input,
      size: conf.size,
      count: conf.count,
      dirs: conf.dirs,
      seed,
      title: `Desafio do dia ${brDate(key)}${t ? ` · ${t.name}` : ''}`,
      hints: t?.hints,
    });
    setLevel('medio');
    if (t) setTheme(t.slug);
    setDailyKey(key);
    const prev = Number(localStorage.getItem(DAILY_PREFIX + key)) || 0;
    setDailyBest(prev > 0 ? prev : null);
    resetWith(p);
    setAnnounce(`Desafio do dia carregado: ${t?.name ?? ''}.`);
  }

  function resetWith(p: Puzzle) {
    setPuzzle(p);
    setFound([]);
    setAnchor(null);
    setHover(null);
    setHint(null);
    setDoneHidden(false);
    setCursor(null);
    setElapsed(0);
    drag.current = { active: false, moved: false, anchor: null, tapMode: false };
  }

  function cellAt(x: number, y: number): Cell | null {
    const el = gridRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const c = Math.floor(((x - rect.left) / rect.width) * n);
    const r = Math.floor(((y - rect.top) / rect.height) * n);
    if (r < 0 || r >= n || c < 0 || c >= n) return null;
    return [r, c];
  }

  function finish(a: Cell, b: Cell) {
    const end = snap(a, b, n);
    drag.current = { active: false, moved: false, anchor: null, tapMode: false };
    setAnchor(null);
    setHover(null);
    if (end[0] === a[0] && end[1] === a[1]) return;
    const cells = lineCells(a, end);
    const str = cells.map(([r, c]) => puzzle.grid[r][c]).join('');
    const rev = str.split('').reverse().join('');
    const foundWords = new Set(found.map((f) => f.word));
    const match = puzzle.placements.find((p) => !foundWords.has(p.word) && (p.word === str || p.word === rev));
    if (match) {
      const next = [...found, { word: match.word, a, b: end, color: COLORS[found.length % COLORS.length] }];
      setFound(next);
      setHint(null);
      setAnnounce(
        next.length === total
          ? `Parabéns! Você encontrou todas as ${total} palavras.`
          : `Encontrou ${match.display}. ${total - next.length === 1 ? 'Falta 1' : `Faltam ${total - next.length}`}.`,
      );
    } else {
      setWrong(true);
      setAnnounce('Não é uma palavra da lista. Tente de novo.');
      setTimeout(() => setWrong(false), 350);
    }
  }

  function onPointerDown(e: PointerEvent) {
    if (done) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    e.preventDefault();
    const d = drag.current;
    if (d.tapMode && d.anchor) {
      // Second tap of tap-tap selection.
      finish(d.anchor, cell);
      return;
    }
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { active: true, moved: false, anchor: cell, tapMode: false };
    setAnchor(cell);
    setHover(cell);
  }

  function onPointerMove(e: PointerEvent) {
    const d = drag.current;
    if (!d.active || !d.anchor) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    if (cell[0] !== d.anchor[0] || cell[1] !== d.anchor[1]) d.moved = true;
    setHover(snap(d.anchor, cell, n));
  }

  function onPointerUp(e: PointerEvent) {
    const d = drag.current;
    if (!d.active || !d.anchor) return;
    const cell = cellAt(e.clientX, e.clientY) ?? hover ?? d.anchor;
    if (d.moved) {
      finish(d.anchor, cell);
    } else {
      // A tap without movement: wait for a second tap on the last letter.
      drag.current = { active: false, moved: false, anchor: d.anchor, tapMode: true };
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (done) return;
    const moves: Record<string, Cell> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const cur = cursorRef.current ?? [0, 0];
    if (moves[e.key]) {
      e.preventDefault();
      const [dr, dc] = moves[e.key];
      const next: Cell = [Math.min(n - 1, Math.max(0, cur[0] + dr)), Math.min(n - 1, Math.max(0, cur[1] + dc))];
      setCursor(next);
      if (drag.current.anchor) setHover(snap(drag.current.anchor, next, n));
      setAnnounce(`Linha ${next[0] + 1}, coluna ${next[1] + 1}: ${puzzle.grid[next[0]][next[1]]}`);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!cursorRef.current) {
        setCursor(cur);
        setAnnounce(`Linha 1, coluna 1: ${puzzle.grid[0][0]}`);
        return;
      }
      if (!drag.current.anchor) {
        drag.current = { active: false, moved: false, anchor: cur, tapMode: true };
        setAnchor(cur);
        setHover(cur);
        setAnnounce(`Início marcado na letra ${puzzle.grid[cur[0]][cur[1]]}. Vá até a última letra e aperte Enter.`);
      } else {
        finish(drag.current.anchor, cur);
      }
    } else if (e.key === 'Escape' && drag.current.anchor) {
      drag.current = { active: false, moved: false, anchor: null, tapMode: false };
      setAnchor(null);
      setHover(null);
      setAnnounce('Seleção cancelada.');
    }
  }

  function printGame() {
    document.body.classList.add('print-game');
    const cleanup = () => {
      document.body.classList.remove('print-game');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
  }

  function showHint() {
    const foundWords = new Set(found.map((f) => f.word));
    const left = puzzle.placements.filter((p) => !foundWords.has(p.word));
    if (!left.length) return;
    const p = left[Math.floor(Math.random() * left.length)];
    setHint([p.r, p.c]);
    setAnnounce(`Dica: uma palavra começa na linha ${p.r + 1}, coluna ${p.c + 1}, letra ${puzzle.grid[p.r][p.c]}.`);
    setTimeout(() => setHint(null), 2500);
  }

  const selCells = new Set<string>();
  if (anchor) {
    for (const [r, c] of lineCells(anchor, hover ?? anchor)) selCells.add(`${r},${c}`);
  }
  const foundSet = new Set(found.map((f) => f.word));

  return (
    <div class="ws" style={{ '--fs': String(scale) }}>
      <div class="ws-toolbar">
        {levels.length > 1 && (
          <div class="ws-seg" role="group" aria-label="Nível de dificuldade">
            {levels.map((l) => (
              <button
                type="button"
                class={l === level ? 'on' : ''}
                aria-pressed={l === level}
                onClick={() => {
                  setLevel(l);
                  newGame(l, theme);
                }}
              >
                {LEVELS[l].label}
              </button>
            ))}
          </div>
        )}
        {themes.length > 1 && (
          <label class="ws-theme">
            <span class="sr-only">Tema</span>
            <select
              value={theme}
              onChange={(e) => {
                const v = (e.currentTarget as HTMLSelectElement).value;
                setTheme(v);
                newGame(level, v);
              }}
            >
              {themes.map((t) => (
                <option value={t.slug}>{t.name}</option>
              ))}
            </select>
          </label>
        )}
        <div class="ws-stats" aria-live="off">
          <span>
            <span aria-hidden="true">⏱ </span>
            <span class="sr-only">Tempo: </span>
            {fmt(elapsed)}
          </span>
          <span>
            <span aria-hidden="true">✔ </span>
            <span class="sr-only">Palavras encontradas: </span>
            {found.length}/{total}
          </span>
        </div>
      </div>

      <div class="ws-main">
        <div class={`ws-board${wrong ? ' wrong' : ''}`} style={{ '--n': String(n) }}>
          <svg class="ws-lines" viewBox={`0 0 ${n} ${n}`} aria-hidden="true">
            {found.map((f) => (
              <line
                x1={f.a[1] + 0.5}
                y1={f.a[0] + 0.5}
                x2={f.b[1] + 0.5}
                y2={f.b[0] + 0.5}
                stroke={f.color}
                stroke-width="0.78"
                stroke-linecap="round"
                opacity="0.75"
              />
            ))}
            {anchor && (
              <line
                x1={anchor[1] + 0.5}
                y1={anchor[0] + 0.5}
                x2={(hover ?? anchor)[1] + 0.5}
                y2={(hover ?? anchor)[0] + 0.5}
                stroke="#2b6cb0"
                stroke-width="0.78"
                stroke-linecap="round"
                opacity="0.35"
              />
            )}
          </svg>
          <div
            ref={gridRef}
            class="ws-grid"
            role="application"
            tabIndex={0}
            aria-label={`Grade de letras ${n} por ${n}`}
            aria-describedby={`ws-help-${puzzle.seed}`}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              drag.current = { active: false, moved: false, anchor: null, tapMode: false };
              setAnchor(null);
              setHover(null);
            }}
          >
            {puzzle.grid.map((row, r) =>
              row.split('').map((ch, c) => {
                const key = `${r},${c}`;
                const cls = ['ws-cell'];
                if (selCells.has(key)) cls.push('sel');
                if (hint && hint[0] === r && hint[1] === c) cls.push('hint');
                if (cursor && cursor[0] === r && cursor[1] === c) cls.push('cur');
                return (
                  <span class={cls.join(' ')} key={key} aria-hidden="true">
                    {ch}
                  </span>
                );
              }),
            )}
          </div>
          {done && !doneHidden && (
            <div class="ws-done" role="group" aria-label="Fim de jogo">
              <p class="ws-done-title">Parabéns! 🎉</p>
              <p>
                Você encontrou as {total} palavras em <b>{fmt(elapsed)}</b>.
              </p>
              {dailyKey && (
                <p>
                  Desafio do dia concluído
                  {dailyBest !== null && dailyBest < elapsed ? <>. Seu melhor tempo hoje: <b>{fmt(dailyBest)}</b></> : ''}.
                  Amanhã tem uma grade nova.
                </p>
              )}
              <button type="button" class="btn btn-primary" ref={doneBtnRef} onClick={() => newGame()}>
                Jogar outro
              </button>
              <button type="button" class="btn" onClick={() => setDoneHidden(true)}>
                Ver a grade
              </button>
              {levels.length > 1 && level !== 'dificil' && (
                <button
                  type="button"
                  class="btn"
                  onClick={() => {
                    const next: LevelKey = level === 'facil' ? 'medio' : 'dificil';
                    setLevel(next);
                    newGame(next, theme);
                  }}
                >
                  Próximo nível
                </button>
              )}
            </div>
          )}
        </div>

        <div class="sr-only">
          <p>Letras da grade, linha por linha:</p>
          <ol>
            {puzzle.grid.map((row) => (
              <li>{row.split('').join(' ')}</li>
            ))}
          </ol>
        </div>

        <aside class="ws-side" aria-label="Lista de palavras e controles">
          <p class="ws-side-title" id={`ws-words-${puzzle.seed}`}>
            {puzzle.title ? `Palavras · ${puzzle.title}` : 'Palavras'}
          </p>
          <ul class="ws-words" aria-labelledby={`ws-words-${puzzle.seed}`}>
            {puzzle.placements.map((p) => (
              <li class={foundSet.has(p.word) ? 'found' : ''}>
                {p.display}
                {foundSet.has(p.word) && <span class="sr-only"> (encontrada)</span>}
                {puzzle.hints?.[p.display] && <small> · {puzzle.hints[p.display]}</small>}
              </li>
            ))}
          </ul>
          <div class="ws-actions">
            <button type="button" class="btn btn-primary" onClick={() => newGame()}>
              Novo jogo
            </button>
            {props.daily && (
              <button type="button" class="btn" onClick={startDaily} aria-pressed={dailyKey !== null}>
                <span aria-hidden="true">📅 </span>Desafio do dia
              </button>
            )}
            <button type="button" class="btn" onClick={showHint} disabled={done}>
              Dica
            </button>
            <button type="button" class="btn" onClick={printGame}>
              <span aria-hidden="true">🖨 </span>Imprimir
            </button>
            <span class="ws-font" role="group" aria-label="Tamanho das letras">
              <button type="button" class="btn" onClick={() => changeScale(-0.1)} title="Diminuir letras">
                A−<span class="sr-only"> (diminuir letras)</span>
              </button>
              <button type="button" class="btn" onClick={() => changeScale(0.1)} title="Aumentar letras">
                A+<span class="sr-only"> (aumentar letras)</span>
              </button>
            </span>
          </div>
          {props.printHref && (
            <a class="ws-print-link" href={props.printHref}>
              <span aria-hidden="true">🖨 </span>
              {props.printLabel ?? 'Versão para imprimir'}
            </a>
          )}
        </aside>
      </div>
      <p class="sr-only" aria-live="polite">
        {announce}
      </p>
      <div class="ws-print print-sheet" aria-hidden="true">
        <div class="sheet-head">
          <p class="sheet-title">{puzzle.title || 'Caça-palavras'}</p>
          <p class="sheet-name">Nome: ______________________ Data: ___/___/____</p>
        </div>
        <Grid puzzle={puzzle} />
        <Words puzzle={puzzle} />
        <p class="sheet-foot">cacapalavrasonline.com</p>
      </div>
      <p class="ws-help" id={`ws-help-${puzzle.seed}`}>
        Arraste o dedo ou o mouse da primeira à última letra. Também funciona tocando na primeira e depois na última letra, ou pelo teclado: setas para andar, Enter na primeira e na última letra, Esc para cancelar.
      </p>
    </div>
  );
}
