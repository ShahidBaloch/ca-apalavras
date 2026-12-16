// Build-time helpers: deterministic puzzles for static pages (same output on every build).
import { buildPuzzle, hashString, LEVELS, type DirOptions, type LevelKey, type Puzzle } from './puzzle';

export interface SheetSpec {
  pool: string[];
  size: number;
  count: number;
  dirs: DirOptions;
  key: string; // unique per sheet, drives the seed
  title?: string;
  hints?: Record<string, string>;
}

export function staticPuzzle(s: SheetSpec): Puzzle {
  return buildPuzzle({ ...s, seed: hashString(s.key) });
}

export function levelPuzzle(pool: string[], level: LevelKey, key: string, title?: string, hints?: Record<string, string>): Puzzle {
  const c = LEVELS[level];
  return staticPuzzle({ pool, size: c.size, count: c.count, dirs: c.dirs, key, title, hints });
}
