import { useMemo, useState } from 'preact/hooks';
import { encodeShare, generatePuzzle, normalizeWord, randomSeed, type DirOptions } from '../lib/puzzle';
import Sheet from './Sheet';
import WordSearchGame from './WordSearchGame';

const EXAMPLE = 'Professora\nEscola\nAmizade\nLeitura\nCaderno\nRecreio\nAlegria\nLápis\nMochila\nAprender';

const MAX_WORDS = 40;

/** Words typed by the user, without repeats ("Gato" and "GATO" count once). */
function parseWords(text: string): string[] {
  const seen = new Set<string>();
  return text
    .split(/[\n,;]+/)
    .map((w) => w.trim())
    .filter((w) => {
      const key = normalizeWord(w);
      if (key.length < 2 || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

interface Props {
  initialSeed: number;
}

export default function PuzzleCreator({ initialSeed }: Props) {
  const [title, setTitle] = useState('Volta às aulas');
  const [text, setText] = useState(EXAMPLE);
  const [size, setSize] = useState(12);
  const [dirs, setDirs] = useState<DirOptions>({ horizontal: true, vertical: true, diagonal: true, reverse: false });
  const [lowercase, setLowercase] = useState(false);
  const [seed, setSeed] = useState(initialSeed);
  const [mode, setMode] = useState<'print' | 'play'>('print');
  const [copied, setCopied] = useState(false);

  const allWords = useMemo(() => parseWords(text), [text]);
  const words = allWords.slice(0, MAX_WORDS);
  const longest = words.reduce((m, w) => Math.max(m, normalizeWord(w).length), 0);
  const puzzle = useMemo(
    () => generatePuzzle({ words, size, dirs, seed, title: title.trim() || undefined }),
    [words, size, dirs, seed, title],
  );

  const toggle = (k: keyof DirOptions) => setDirs((d) => ({ ...d, [k]: !d[k] }));

  async function copyLink() {
    const url = `${location.origin}/jogar#${encodeShare(puzzle)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      prompt('Copie o link:', url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div class="creator">
      <form class="creator-form no-print" onSubmit={(e) => e.preventDefault()}>
        <label class="field">
          <span>Título</span>
          <input type="text" value={title} maxLength={60} onInput={(e) => setTitle(e.currentTarget.value)} />
        </label>
        <label class="field">
          <span>
            Palavras <small>(uma por linha ou separadas por vírgula, até {MAX_WORDS})</small>
          </span>
          <textarea rows={9} value={text} onInput={(e) => setText(e.currentTarget.value)} />
        </label>
        <p class="field-note" aria-live="polite">
          {words.length} palavra{words.length === 1 ? '' : 's'}
          {allWords.length > MAX_WORDS && <b class="warn"> · o limite é {MAX_WORDS}: as {allWords.length - MAX_WORDS} últimas ficaram de fora</b>}
          {longest > 20 ? (
            <b class="warn"> · palavras com mais de 20 letras não cabem em nenhuma grade</b>
          ) : (
            longest > size && <b class="warn"> · a maior tem {longest} letras: aumente a grade</b>
          )}
        </p>
        <label class="field">
          <span>
            Tamanho da grade: {size}×{size}
          </span>
          <input type="range" min={6} max={20} value={size} onInput={(e) => setSize(Number(e.currentTarget.value))} />
        </label>
        <fieldset class="field">
          <legend>Direções</legend>
          <label class="check">
            <input type="checkbox" checked={dirs.horizontal} onChange={() => toggle('horizontal')} /> Horizontal
          </label>
          <label class="check">
            <input type="checkbox" checked={dirs.vertical} onChange={() => toggle('vertical')} /> Vertical
          </label>
          <label class="check">
            <input type="checkbox" checked={dirs.diagonal} onChange={() => toggle('diagonal')} /> Diagonal
          </label>
          <label class="check">
            <input type="checkbox" checked={dirs.reverse} onChange={() => toggle('reverse')} /> De trás para frente
          </label>
        </fieldset>
        <label class="check">
          <input type="checkbox" checked={lowercase} onChange={() => setLowercase((v) => !v)} /> Letras minúsculas
        </label>
        <div class="creator-buttons">
          <a class="btn btn-primary mobile-only" href="#resultado">
            Ver o resultado <span aria-hidden="true">↓</span>
          </a>
          <button type="button" class="btn btn-primary" onClick={() => setSeed(randomSeed())}>
            <span aria-hidden="true">🔀 </span>Gerar outra grade
          </button>
          <button type="button" class="btn" onClick={copyLink} disabled={!puzzle.placements.length}>
            {copied ? 'Link copiado!' : 'Copiar link para jogar online'}
          </button>
        </div>
      </form>

      <div class="creator-preview" id="resultado">
        <div class="ws-seg no-print" role="group" aria-label="Modo">
          <button type="button" class={mode === 'print' ? 'on' : ''} aria-pressed={mode === 'print'} onClick={() => setMode('print')}>
            Folha para imprimir
          </button>
          <button type="button" class={mode === 'play' ? 'on' : ''} aria-pressed={mode === 'play'} onClick={() => setMode('play')}>
            Jogar online
          </button>
        </div>
        {puzzle.unplaced.length > 0 && (() => {
          const tooLong = puzzle.unplaced.filter((w) => normalizeWord(w).length > 20);
          const others = puzzle.unplaced.filter((w) => normalizeWord(w).length <= 20);
          return (
            <p class="warn-box no-print">
              {tooLong.length > 0 && (
                <>
                  {tooLong.length === 1 ? 'Grande demais para qualquer grade' : 'Grandes demais para qualquer grade'}: <b>{tooLong.join(', ')}</b>. O máximo é 20 letras: encurte ou divida em duas palavras.{' '}
                </>
              )}
              {others.length > 0 && (
                <>
                  {others.length === 1 ? 'Não coube na grade' : 'Não couberam na grade'}: <b>{others.join(', ')}</b>. Aumente o tamanho, ative mais direções ou clique em “Gerar outra grade”.
                </>
              )}
            </p>
          );
        })()}
        {!puzzle.placements.length ? (
          <p class="warn-box">Digite pelo menos uma palavra com 2 letras ou mais.</p>
        ) : mode === 'print' ? (
          <Sheet puzzle={puzzle} heading={title.trim() || 'Caça Palavras'} lowercase={lowercase} playLink={false} />
        ) : (
          <WordSearchGame key={`${puzzle.seed}-${puzzle.input.join('|')}-${size}`} initial={puzzle} fixedWords />
        )}
      </div>
    </div>
  );
}
