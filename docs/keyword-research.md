# Keyword research and page plan (2026-12-17)

How many new pages and posts the site needs, and which keyword each one targets.
This file is the plan only. The page text is written later, page by page, following [seo-checklist.md](seo-checklist.md).

## Data sources

| Source | What it gave | Rows |
|---|---|---|
| Ahrefs Keywords Explorer, Brazil, "caça palavras" matching terms (top 400 of 35,508) | Volume, KD, traffic potential, parent topic | 398 |
| Ahrefs Keywords Explorer, Portugal, "sopa de letras" (top 45 of 2,220) | Volume, KD | 45 |
| Google autosuggest (a–z and 1–9 after every seed, Brazil and Portugal) | Long-tail phrases people type | 3,354 |
| Ahrefs volume for the whole autosuggest list (uploaded as a keyword list) | Volume for each phrase | 3,354 |

- Full list: [keywords.csv](keywords.csv), with 3,797 keywords. Columns: keyword, country, source, volume, KD, traffic potential, parent topic, cluster, target URL and page status (`existe` / `novo` / `não mirar`).
- 950 keywords have an Ahrefs volume. Their total is about 270,000 searches a month.
- `<20` (Brazil) and `0-10` (Portugal) mean Ahrefs lists the phrase below that number. They are still real searches: they come from Google autosuggest.
- Google Keyword Planner was tried too. The Google Ads account is cancelled, so it only shows ranges (10–100, 100–1K), and Ahrefs gives exact numbers. Its draft plan "kp_br" stays in the Google Ads account; delete it there if you want.
- Almost every keyword is KD 0–10 (easy). The few hard ones are brand searches (Racha Cuca, Geniol, G1, Coquetel), which we do not target.

### Do not target

- **Brand and site names** (38 keywords, about 10,000 searches): racha cuca, geniol, g1, o globo, coquetel, wordwall, educolorir. People want that site, not ours.
- **Characters and trademarks** (99 keywords): Harry Potter, Barbie, Turma da Mônica, Minecraft, Bob Esponja, K-pop bands, Hello Kitty, Netflix shows. These are copyright and trademark risks for a site with ads.

## How many pages: the total

| Group | Pages now | New pages | Total |
|---|---:|---:|---:|
| Main pages (home, imprimir, criar, levels, school years, subjects) | 14 | 15 | 29 |
| Português sub-pages (sílabas, dígrafos, letras, gramática) | 0 | 34 | 34 |
| Theme pages (`/temas/...`) | 21 | 37 | 58 |
| Subject sub-pages (história, ciências, geografia, matemática) | 0 | 21 | 21 |
| Portugal (`/sopa-de-letras`) | 0 | 6 | 6 |
| Blog posts | 5 | 15 | 20 |
| **Total** | **40** | **128** | **168** |

(Pages now = the pages in `scripts/seo-keywords.json` without the two hubs `/temas` and `/blog`. Legal pages are not counted.)

**About 1,000 pages:** the data supports about 130 new pages, not 1,000. Past that point, new pages would target keywords with no searches, or copy each other with only the word list changed. Google treats that as "scaled content abuse" and can drop the whole site. If a cluster grows later (for example, letters or history topics get traffic), add pages there based on Search Console data.

## 1. Main pages (15 new)

Volume = Ahrefs monthly searches in Brazil for every keyword in that page's cluster (from `keywords.csv`).

| # | URL | Main keyword | Cluster volume | Priority |
|---:|---|---|---:|---|
| 1 | `/caca-palavras-para-imprimir/adultos` | caça palavras para imprimir adulto | 2,990 | P1 |
| 2 | `/5-ano` | caça palavras 5º ano | 2,470 | P1 |
| 3 | `/caca-palavras-para-imprimir/medio` | caça palavras para imprimir nível médio | 2,390 | P1 |
| 4 | `/caca-palavras-para-imprimir/letra-grande` | caça palavras letra grande | 1,730 | P1 |
| 5 | `/6-ano` | caça palavras 6º ano | 6º–9º together: 1,620 | P2 |
| 6 | `/7-ano` | caça palavras 7º ano | (with 6º ano) | P2 |
| 7 | `/8-ano` | caça palavras 8º ano | (with 6º ano) | P3 |
| 8 | `/9-ano` | caça palavras 9º ano | (with 6º ano) | P3 |
| 9 | `/matematica` | caça palavras de matemática | 1,420 | P1 |
| 10 | `/ciencias` | caça palavras de ciências | 780 | P2 |
| 11 | `/historia` | caça palavras de história | 690 | P2 |
| 12 | `/geografia` | caça palavras de geografia | 640 | P2 |
| 13 | `/educacao-fisica` | caça palavras educação física | 410 | P2 |
| 14 | `/artes` | caça palavras de artes | 160 | P3 |
| 15 | `/portugues/ortografia` | caça palavras ortografia | 4,610 (whole cluster, split in section 2) | P1 |

The existing pages also get the keywords mapped to them in `keywords.csv` (for example `/infantil` +29 keywords, `/temas/natal` +25). Add the strongest ones to their H2s and FAQs.

## 2. Português sub-pages (34 new)

Hub: `/portugues`. Each sub-page has its own word list, so no two pages are the same.

| Sub-group | Pages | Example keywords (volume) |
|---|---:|---|
| Sílabas: `/portugues/silabas-simples`, `/portugues/silabas-complexas` | 2 | sílabas complexas 150, sílabas simples 150, silábico 100 |
| Dígrafos: `/portugues/digrafos` (ch, lh, nh, ss), `/portugues/r-e-rr` | 2 | com rr 70, nh 70, com ch 60, com ss 50 |
| Encontros: `/portugues/encontros-consonantais` | 1 | encontro consonantal, hiato, ditongo (<20 each) |
| Classes gramaticais: substantivos, adjetivos, verbos, advérbios, pronomes, sinônimos e antônimos | 6 | substantivos 250, adjetivos 200, verbos 200, advérbios 60 |
| Letters: `/portugues/letra-a` … `/portugues/letra-z` (no K, W, Y) | 23 | letra V 100, letra C 90, com J 80, letra G 80, letra M 80 (all letters: 1,000) |

## 3. New theme pages (37 new)

Hub: `/temas`. "Publish by" is about 4–6 weeks before the date, so Google has time to index the page.

| # | URL | Main keyword | Cluster volume | Publish by |
|---:|---|---|---:|---|
| 1 | `/temas/volta-as-aulas` | caça palavras volta às aulas | 370 | Jan 2027 |
| 2 | `/temas/dia-da-mulher` | caça palavras dia da mulher | 250 | Feb 2027 |
| 3 | `/temas/dia-da-agua` | caça palavras dia da água | 140 | Feb 2027 |
| 4 | `/temas/povos-indigenas` | caça palavras povos indígenas | 290 | Mar 2027 |
| 5 | `/temas/tiradentes` | caça palavras Tiradentes | <20 | Mar 2027 |
| 6 | `/temas/dia-do-trabalho` | caça palavras dia do trabalho | 70 | Mar 2027 |
| 7 | `/temas/meio-ambiente` | caça palavras meio ambiente | 770 | Apr 2027 |
| 8 | `/temas/dia-dos-pais` | caça palavras dia dos pais | 240 | Jun 2027 |
| 9 | `/temas/dia-do-estudante` | caça palavras dia do estudante | 250 | Jul 2027 |
| 10 | `/temas/independencia-do-brasil` | caça palavras independência do Brasil | 590 | Jul 2027 |
| 11 | `/temas/setembro-amarelo` | caça palavras setembro amarelo | 170 | Aug 2027 |
| 12 | `/temas/dia-da-arvore` | caça palavras dia da árvore | 80 | Aug 2027 |
| 13 | `/temas/primavera` | caça palavras primavera | 90 | Aug 2027 |
| 14 | `/temas/dia-das-criancas` | caça palavras dia das crianças | 250 | Sep 2027 |
| 15 | `/temas/dia-do-professor` | caça palavras dia do professor | <20 | Sep 2027 |
| 16 | `/temas/outubro-rosa` | caça palavras outubro rosa | 60 | Sep 2027 |
| 17 | `/temas/halloween` | caça palavras halloween | 200 | Sep 2027 |
| 18 | `/temas/consciencia-negra` | caça palavras consciência negra | 910 | Oct 2027 |
| 19 | `/temas/novembro-azul` | caça palavras novembro azul | <20 | Oct 2027 |
| 20 | `/temas/ano-novo` | caça palavras ano novo | <20 | Nov 2027 |
| 21 | `/temas/valores` | caça palavras valores humanos | 680 | any time |
| 22 | `/temas/emocoes` | caça palavras das emoções | 240 | any time |
| 23 | `/temas/familia` | caça palavras família | (in emoções) | any time |
| 24 | `/temas/sistema-solar` | caça palavras sistema solar | 190 | any time |
| 25 | `/temas/alimentacao-saudavel` | caça palavras alimentação saudável | 150 | any time |
| 26 | `/temas/instrumentos-musicais` | caça palavras instrumentos musicais | 150 | any time |
| 27 | `/temas/brincadeiras` | caça palavras brincadeiras populares | 140 | any time |
| 28 | `/temas/tecnologia` | caça palavras tecnologia | 120 | any time |
| 29 | `/temas/estados-do-brasil` | caça palavras estados do Brasil | 260 | any time |
| 30 | `/temas/cha-de-bebe` | caça palavras chá de bebê | 100 | any time |
| 31 | `/temas/dias-da-semana` | caça palavras dias da semana | 90 (with meses) | any time |
| 32 | `/temas/meses-do-ano` | caça palavras meses do ano | (with dias) | any time |
| 33 | `/temas/higiene` | caça palavras higiene pessoal | 40 | any time |
| 34 | `/temas/transito` | caça palavras trânsito | 20 | any time |
| 35 | `/temas/dinossauros` | caça palavras dinossauros | <20 | any time |
| 36 | `/temas/fabulas` | caça palavras fábulas | <20 | any time |
| 37 | `/temas/historias-biblicas` | caça palavras histórias bíblicas | 60 | before Easter 2027 |

Easter 2027 is on 28 March, Dia das Mães on 9 May and Dia dos Pais on 8 August. Check the existing seasonal pages (`/temas/carnaval`, `/temas/pascoa`, `/temas/dia-das-maes`, `/temas/festa-junina`, `/temas/folclore`, `/temas/natal`) about 6 weeks before their dates too.

## 4. Subject sub-pages (21 new)

Each links up to its subject hub from section 1.

| Hub | Pages | Pages and main keyword volume |
|---|---:|---|
| `/historia` | 10 | roma-antiga 150, reforma-protestante 70, revolucao-industrial 70, guerra-fria 20, revolucao-francesa, grecia-antiga, egito-antigo, idade-media, era-vargas, mesopotamia (<20 each) |
| `/ciencias` | 4 | quimica 100, celulas 100, corpo-humano-sistemas (digestório, respiratório, nervoso), agua |
| `/geografia` | 4 | biomas-brasileiros 130, urbanizacao 90, regioes-do-brasil 60, continentes |
| `/matematica` | 3 | tabuada-e-multiplicacao 100, numeros, geometria |

## 5. Portugal: sopa de letras (6 new)

Portuguese from Portugal (pt-PT), with its own `hreflang="pt-PT"`. Portugal searches "sopa de letras", not "caça palavras".

| # | URL | Main keyword | Volume (Portugal) |
|---:|---|---|---:|
| 1 | `/sopa-de-letras` | sopa de letras (online game) | 4,100 + online 450 + online grátis 250 |
| 2 | `/sopa-de-letras/para-imprimir` | sopa de letras para imprimir | 600 + PDF 250 + imprimir 150 |
| 3 | `/sopa-de-letras/criar` | criar sopa de letras | 200 + fazer 250 + gerador 130 |
| 4 | `/sopa-de-letras/criancas` | sopa de letras para crianças | 150 + 100 |
| 5 | `/sopa-de-letras/ingles` | sopa de letras em inglês | 150 + 50 |
| 6 | `/sopa-de-letras/natal` | sopa de letras natal | 100 + 90 |

## 6. Blog posts (15 new)

Each post is 700–2000 words and links to the pages it supports.

| # | Slug | Main keyword | Volume |
|---:|---|---|---:|
| 1 | `caca-palavras-ou-caca-palavras` | caça palavras tem hífen | 670 |
| 2 | `beneficios-do-caca-palavras` | benefícios do caça palavras | <20 |
| 3 | `como-fazer-caca-palavras-no-word` | caça palavras para imprimir word | 70 |
| 4 | `caca-palavras-por-numero-de-palavras` | caça palavras com 20 / 50 / 100 palavras | 160 |
| 5 | `caca-palavras-em-libras` | caça palavras em libras | 150 |
| 6 | `caca-palavras-para-eja` | caça palavras EJA | 20 |
| 7 | `caca-palavras-para-autistas` | caça palavras para autistas | <20 |
| 8 | `caca-palavras-na-sala-de-aula-bncc` | caça palavras habilidades BNCC | <20 |
| 9 | `caca-palavras-ou-cruzadinha` | caça palavras ou palavras cruzadas | <20 |
| 10 | `dicas-para-achar-palavras-mais-rapido` | como achar palavras no caça palavras | <20 |
| 11 | `historia-do-caca-palavras` | origem do caça palavras | <20 |
| 12 | `caca-palavras-para-adolescentes` | caça palavras para adolescentes | 70 |
| 13 | `caca-palavras-com-gabarito-como-corrigir` | caça palavras com gabarito | 50 |
| 14 | `jogos-de-palavras-para-criancas` | jogos de palavras para crianças | (check before writing) |
| 15 | `palavras-para-caca-palavras` | lista de palavras para caça palavras | (check before writing) |

Also update the existing post `/blog/calendario-caca-palavras-datas-comemorativas` with the 2027 dates in January 2027.

## Order of work

1. **P1, January 2027 (9 pages):** the 4 pages in section 1 marked P1 that are not subjects, `/matematica`, `/portugues/ortografia`, `/sopa-de-letras`, `/temas/volta-as-aulas` and `/temas/dia-da-mulher`. These have the most volume, or a date coming soon.
2. **P2, February to April 2027 (about 35 pages):** the other subject hubs, `/6-ano`, `/7-ano`, the sílabas, dígrafos and gramática pages, the March–May themes, the other 5 Portugal pages and blog posts 1–5.
3. **P3, May to December 2027 (about 85 pages):** the 23 letter pages, the subject sub-pages, the rest of the themes in date order (table in section 3), `/8-ano`, `/9-ano`, `/artes` and blog posts 6–15.

Pace: about 10–12 pages a month. Before writing each page:

1. Check the Google top 10 for the main keyword.
2. Add the URL and keyword to `scripts/seo-keywords.json`.
3. Run `npm run build` and `npm run check:seo`.

## Cannibalization rules for the new pages

- `/caca-palavras-para-idosos` is **not** a new page. The blog post `/blog/caca-palavras-para-idosos` already targets that keyword: grow that post instead (280 searches in its cluster).
- `/portugues` keeps "caça palavras português". The sub-pages each target one narrow topic (a letter, a dígrafo, a word class) and link back to the hub.
- `/infantil` keeps "caça palavras infantil" and alfabetização stays with its blog post. `/1-ano` to `/5-ano` keep the school-year keywords.
- `/dificil` (play online) and `/caca-palavras-para-imprimir/dificil` (print) stay split by intent, as now. `/caca-palavras-para-imprimir/medio` and `/adultos` follow the same pattern.
- `/temas/biblico` keeps "caça palavras bíblico". `/temas/historias-biblicas` targets the story names (Jonas, 10 mandamentos, José do Egito).
