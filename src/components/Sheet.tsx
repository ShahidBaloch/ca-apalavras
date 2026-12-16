import { answerCellSet, encodeShare, type Puzzle } from '../lib/puzzle';

interface Props {
  puzzle: Puzzle;
  heading: string;
  subheading?: string;
  lowercase?: boolean;
  /** Show the "play online" link to /jogar#... */
  playLink?: boolean;
  /** Footer text printed on the sheet. */
  footer?: string;
}

/** Answer-key stroke colours: light enough to read the letters, distinct in greyscale too. */
const KEY_COLORS = ['#f6c453', '#7fd1b9', '#f59fb0', '#9cc3f5', '#c4a7f2', '#ffb26b', '#a8e07a', '#f28b82'];

export function Grid({ puzzle, answers, lowercase }: { puzzle: Puzzle; answers?: Set<string>; lowercase?: boolean }) {
  return (
    <div class="pgrid-wrap">
      <div
        class="pgrid"
        style={{ '--n': String(puzzle.size) }}
        role="img"
        aria-label={`Grade de letras ${puzzle.size} por ${puzzle.size}${answers ? ', com as respostas destacadas' : ''}`}
      >
        {answers && (
          // One rounded stroke per word, so words that touch stay easy to tell apart.
          <svg class="pgrid-key" viewBox={`0 0 ${puzzle.size} ${puzzle.size}`} aria-hidden="true">
            {puzzle.placements.map((p, i) => {
              const L = p.word.length - 1;
              return (
                <line
                  x1={p.c + 0.5}
                  y1={p.r + 0.5}
                  x2={p.c + p.dc * L + 0.5}
                  y2={p.r + p.dr * L + 0.5}
                  stroke={KEY_COLORS[i % KEY_COLORS.length]}
                />
              );
            })}
          </svg>
        )}
        {puzzle.grid.map((row) =>
          row.split('').map((ch) => <span>{lowercase ? ch.toLowerCase() : ch}</span>),
        )}
      </div>
    </div>
  );
}

export function Words({ puzzle, lowercase }: { puzzle: Puzzle; lowercase?: boolean }) {
  return (
    <ul class="pwords">
      {puzzle.placements.map((p) => (
        <li>
          {lowercase ? p.display.toLowerCase() : p.display.toUpperCase()}
          {puzzle.hints?.[p.display] && <small> ({puzzle.hints[p.display]})</small>}
        </li>
      ))}
    </ul>
  );
}

export default function Sheet({ puzzle, heading, subheading, lowercase, playLink = true, footer = 'cacapalavrasonline.com' }: Props) {
  const answers = answerCellSet(puzzle);
  const id = `folha-${puzzle.seed}-${puzzle.size}`;
  // Spoken after each button so "Imprimir" is not three identical buttons in a row.
  const ctx = <span class="sr-only"> ({subheading ?? heading})</span>;
  return (
    <article class="sheet-wrap" aria-labelledby={subheading ? `${id}-h ${id}-s` : `${id}-h`}>
      <div class="print-sheet">
        <div class="sheet-head">
          <h3 id={`${id}-h`}>{heading}</h3>
          {subheading && <p class="sheet-sub" id={`${id}-s`}>{subheading}</p>}
          <p class="sheet-name">Nome: ______________________ Data: ___/___/____</p>
        </div>
        <Grid puzzle={puzzle} lowercase={lowercase} />
        <Words puzzle={puzzle} lowercase={lowercase} />
        <p class="sheet-foot">{footer}</p>
      </div>
      <div class="print-sheet answer-sheet">
        <div class="sheet-head">
          <h3>Gabarito · {heading}</h3>
        </div>
        <Grid puzzle={puzzle} answers={answers} lowercase={lowercase} />
        <Words puzzle={puzzle} lowercase={lowercase} />
        <p class="sheet-foot">{footer}</p>
      </div>
      <div class="sheet-actions no-print">
        <button type="button" class="btn btn-primary" data-print="one">
          <span aria-hidden="true">🖨 </span>Imprimir{ctx}
        </button>
        <button type="button" class="btn" data-print="one" data-key="1">
          <span aria-hidden="true">🖨 </span><span class="sr-only">Imprimir </span>Com gabarito{ctx}
        </button>
        <button type="button" class="btn" data-toggle-key aria-expanded="false">
          <span data-label>Ver gabarito</span>
          {ctx}
        </button>
        {playLink && (
          <a class="btn btn-ghost" rel="nofollow" href={`/jogar#${encodeShare(puzzle)}`}>
            Jogar online{ctx}
          </a>
        )}
      </div>
    </article>
  );
}
