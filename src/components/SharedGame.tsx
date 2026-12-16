import { useEffect, useState } from 'preact/hooks';
import { decodeShare, type Puzzle } from '../lib/puzzle';
import Sheet from './Sheet';
import WordSearchGame from './WordSearchGame';

/** Reads the puzzle from the URL hash (made by the creator or a printable sheet). */
export default function SharedGame() {
  const [puzzle, setPuzzle] = useState<Puzzle | null | undefined>(undefined);
  const [showSheet, setShowSheet] = useState(false);

  useEffect(() => {
    const load = () => setPuzzle(location.hash.length > 1 ? decodeShare(location.hash) : null);
    load();
    addEventListener('hashchange', load);
    return () => removeEventListener('hashchange', load);
  }, []);

  if (puzzle === undefined) return <p>Carregando…</p>;
  if (!puzzle || !puzzle.placements.length)
    return (
      <div class="warn-box">
        <p>Este link não contém um caça-palavras válido.</p>
        <p>
          <a href="/">Jogar um caça-palavras agora</a> ou <a href="/criar-caca-palavras">criar o seu</a>.
        </p>
      </div>
    );

  return (
    <div>
      <h2 class="no-print">{puzzle.title || 'Caça Palavras'}</h2>
      <WordSearchGame initial={puzzle} fixedWords />
      <p class="no-print">
        <button type="button" class="btn" onClick={() => setShowSheet((v) => !v)}>
          {showSheet ? 'Esconder versão para imprimir' : 'Versão para imprimir'}
        </button>
      </p>
      {showSheet && <Sheet puzzle={puzzle} heading={puzzle.title || 'Caça Palavras'} playLink={false} />}
      <p class="no-print">
        Quer fazer o seu? <a href="/criar-caca-palavras">Crie um caça-palavras grátis</a>.
      </p>
    </div>
  );
}
