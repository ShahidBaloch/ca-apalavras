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

export function Grid({ puzzle, answers, lowercase }: { puzzle: Puzzle; answers?: Set<string>; lowercase?: boolean }) {
  return (
    <div class="pgrid-wrap">
      <div
        class="pgrid"
        style={{ '--n': String(puzzle.size) }}
        role="img"
        aria-label={`Grade de letras ${puzzle.size} por ${puzzle.size}${answers ? ', com as respostas destacadas' : ''}`}
      >
        {puzzle.grid.map((row, r) =>
          row.split('').map((ch, c) => (
            <span class={answers?.has(`${r},${c}`) ? 'hl' : undefined}>{lowercase ? ch.toLowerCase() : ch}</span>
          )),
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
  return (
    <article class="sheet-wrap">
      <div class="print-sheet">
        <header class="sheet-head">
          <h3>{heading}</h3>
          {subheading && <p class="sheet-sub">{subheading}</p>}
          <p class="sheet-name">Nome: ______________________ Data: ___/___/____</p>
        </header>
        <Grid puzzle={puzzle} lowercase={lowercase} />
        <Words puzzle={puzzle} lowercase={lowercase} />
        <p class="sheet-foot">{footer}</p>
      </div>
      <div class="print-sheet answer-sheet">
        <header class="sheet-head">
          <h3>Gabarito · {heading}</h3>
        </header>
        <Grid puzzle={puzzle} answers={answers} lowercase={lowercase} />
        <Words puzzle={puzzle} lowercase={lowercase} />
        <p class="sheet-foot">{footer}</p>
      </div>
      <div class="sheet-actions no-print">
        <button type="button" class="btn btn-primary" data-print="one">
          <span aria-hidden="true">🖨 </span>Imprimir
        </button>
        <button type="button" class="btn" data-print="one" data-key="1" title="Imprimir com gabarito">
          <span aria-hidden="true">🖨 </span>Com gabarito
        </button>
        <button type="button" class="btn" data-toggle-key aria-expanded="false">
          Ver gabarito
        </button>
        {playLink && (
          <a class="btn btn-ghost" rel="nofollow" href={`/jogar#${encodeShare(puzzle)}`}>
            Jogar online
          </a>
        )}
      </div>
    </article>
  );
}
