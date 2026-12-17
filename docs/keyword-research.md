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

| # | URL | Main keyword | Cluster volume | Priority | Date |
|---:|---|---|---:|---|---|
| 1 | `/caca-palavras-para-imprimir/adultos` | caça palavras para imprimir adulto | 2,990 | P1 | 23/12/2026 |
| 2 | `/5-ano` | caça palavras 5º ano | 2,470 | P1 | 26/12/2026 |
| 3 | `/caca-palavras-para-imprimir/medio` | caça palavras para imprimir nível médio | 2,390 | P1 | 01/01/2027 |
| 4 | `/caca-palavras-para-imprimir/letra-grande` | caça palavras letra grande | 1,730 | P1 | 16/01/2027 |
| 5 | `/6-ano` | caça palavras 6º ano | 6º–9º together: 1,620 | P2 | 31/01/2027 |
| 6 | `/7-ano` | caça palavras 7º ano | (with 6º ano) | P2 | 03/02/2027 |
| 7 | `/8-ano` | caça palavras 8º ano | (with 6º ano) | P3 | 10/05/2027 |
| 8 | `/9-ano` | caça palavras 9º ano | (with 6º ano) | P3 | 15/06/2027 |
| 9 | `/matematica` | caça palavras de matemática | 1,420 | P1 | 07/01/2027 |
| 10 | `/ciencias` | caça palavras de ciências | 780 | P2 | 22/01/2027 |
| 11 | `/historia` | caça palavras de história | 690 | P2 | 25/01/2027 |
| 12 | `/geografia` | caça palavras de geografia | 640 | P2 | 28/01/2027 |
| 13 | `/educacao-fisica` | caça palavras educação física | 410 | P2 | 06/02/2027 |
| 14 | `/artes` | caça palavras de artes | 160 | P3 | 25/05/2027 |
| 15 | `/portugues/ortografia` | caça palavras ortografia | 4,610 (whole cluster, split in section 2) | P1 | 04/01/2027 |

The existing pages also get the keywords mapped to them in `keywords.csv` (for example `/infantil` +29 keywords, `/temas/natal` +25). Add the strongest ones to their H2s and FAQs.

## 2. Português sub-pages (34 new)

Hub: `/portugues`. Each sub-page has its own word list, so no two pages are the same. They start on 24/02/2027, after the hub `/portugues/ortografia` (04/01/2027). Each page's date is in the publishing calendar.

| Sub-group | Pages | Example keywords (volume) |
|---|---:|---|
| Sílabas: `/portugues/silabas-simples`, `/portugues/silabas-complexas` | 2 | sílabas complexas 150, sílabas simples 150, silábico 100 |
| Dígrafos: `/portugues/digrafos` (ch, lh, nh, ss), `/portugues/r-e-rr` | 2 | com rr 70, nh 70, com ch 60, com ss 50 |
| Encontros: `/portugues/encontros-consonantais` | 1 | encontro consonantal, hiato, ditongo (<20 each) |
| Classes gramaticais: substantivos, adjetivos, verbos, advérbios, pronomes, sinônimos e antônimos | 6 | substantivos 250, adjetivos 200, verbos 200, advérbios 60 |
| Letters: `/portugues/letra-a` … `/portugues/letra-z` (no K, W, Y) | 23 | letra V 100, letra C 90, com J 80, letra G 80, letra M 80 (all letters: 1,000) |

## 3. New theme pages (37 new)

Hub: `/temas`. Each seasonal page goes live 4–10 weeks before its date, so Google has time to index it. All dates are in the calendar below.

| # | URL | Main keyword | Cluster volume | Publish date |
|---:|---|---|---:|---|
| 1 | `/temas/volta-as-aulas` | caça palavras volta às aulas | 370 | 20/12/2026 |
| 2 | `/temas/dia-da-mulher` | caça palavras dia da mulher | 250 | 29/12/2026 |
| 3 | `/temas/dia-da-agua` | caça palavras dia da água | 140 | 13/01/2027 |
| 4 | `/temas/povos-indigenas` | caça palavras povos indígenas | 290 | 09/02/2027 |
| 5 | `/temas/tiradentes` | caça palavras Tiradentes | <20 | 12/02/2027 |
| 6 | `/temas/dia-do-trabalho` | caça palavras dia do trabalho | 70 | 21/02/2027 |
| 7 | `/temas/meio-ambiente` | caça palavras meio ambiente | 770 | 29/03/2027 |
| 8 | `/temas/dia-dos-pais` | caça palavras dia dos pais | 240 | 31/05/2027 |
| 9 | `/temas/dia-do-estudante` | caça palavras dia do estudante | 250 | 03/06/2027 |
| 10 | `/temas/independencia-do-brasil` | caça palavras independência do Brasil | 590 | 30/06/2027 |
| 11 | `/temas/setembro-amarelo` | caça palavras setembro amarelo | 170 | 24/06/2027 |
| 12 | `/temas/dia-da-arvore` | caça palavras dia da árvore | 80 | 15/07/2027 |
| 13 | `/temas/primavera` | caça palavras primavera | 90 | 18/07/2027 |
| 14 | `/temas/dia-das-criancas` | caça palavras dia das crianças | 250 | 05/08/2027 |
| 15 | `/temas/dia-do-professor` | caça palavras dia do professor | <20 | 08/08/2027 |
| 16 | `/temas/outubro-rosa` | caça palavras outubro rosa | 60 | 24/07/2027 |
| 17 | `/temas/halloween` | caça palavras halloween | 200 | 23/08/2027 |
| 18 | `/temas/consciencia-negra` | caça palavras consciência negra | 910 | 13/09/2027 |
| 19 | `/temas/novembro-azul` | caça palavras novembro azul | <20 | 26/08/2027 |
| 20 | `/temas/ano-novo` | caça palavras ano novo | <20 | 25/10/2027 |
| 21 | `/temas/valores` | caça palavras valores humanos | 680 | 05/03/2027 |
| 22 | `/temas/emocoes` | caça palavras das emoções | 240 | 04/05/2027 |
| 23 | `/temas/familia` | caça palavras família | (in emoções) | 20/08/2027 |
| 24 | `/temas/sistema-solar` | caça palavras sistema solar | 190 | 19/05/2027 |
| 25 | `/temas/alimentacao-saudavel` | caça palavras alimentação saudável | 150 | 09/06/2027 |
| 26 | `/temas/instrumentos-musicais` | caça palavras instrumentos musicais | 150 | 27/06/2027 |
| 27 | `/temas/brincadeiras` | caça palavras brincadeiras populares | 140 | 12/07/2027 |
| 28 | `/temas/tecnologia` | caça palavras tecnologia | 120 | 02/08/2027 |
| 29 | `/temas/estados-do-brasil` | caça palavras estados do Brasil | 260 | 23/03/2027 |
| 30 | `/temas/cha-de-bebe` | caça palavras chá de bebê | 100 | 07/09/2027 |
| 31 | `/temas/dias-da-semana` | caça palavras dias da semana | 90 (with meses) | 22/09/2027 |
| 32 | `/temas/meses-do-ano` | caça palavras meses do ano | (with dias) | 04/10/2027 |
| 33 | `/temas/higiene` | caça palavras higiene pessoal | 40 | 19/10/2027 |
| 34 | `/temas/transito` | caça palavras trânsito | 20 | 31/10/2027 |
| 35 | `/temas/dinossauros` | caça palavras dinossauros | <20 | 09/11/2027 |
| 36 | `/temas/fabulas` | caça palavras fábulas | <20 | 18/11/2027 |
| 37 | `/temas/historias-biblicas` | caça palavras histórias bíblicas | 60 | 19/01/2027 |

Easter 2027 is on 28 March, Dia das Mães on 9 May and Dia dos Pais on 8 August. Check the existing seasonal pages (`/temas/carnaval`, `/temas/pascoa`, `/temas/dia-das-maes`, `/temas/festa-junina`, `/temas/folclore`, `/temas/natal`) about 6 weeks before their dates too.

## 4. Subject sub-pages (21 new)

Each links up to its subject hub from section 1, and goes live after it. Each page's date is in the publishing calendar.

| Hub | Pages | Pages and main keyword volume |
|---|---:|---|
| `/historia` | 10 | roma-antiga 150, reforma-protestante 70, revolucao-industrial 70, guerra-fria 20, revolucao-francesa, grecia-antiga, egito-antigo, idade-media, era-vargas, mesopotamia (<20 each) |
| `/ciencias` | 4 | quimica 100, celulas 100, sistemas-do-corpo-humano (digestório, respiratório, nervoso), agua |
| `/geografia` | 4 | biomas-brasileiros 130, urbanizacao 90, regioes-do-brasil 60, continentes |
| `/matematica` | 3 | tabuada-e-multiplicacao 100, numeros, geometria |

## 5. Portugal: sopa de letras (6 new)

Portuguese from Portugal (pt-PT), with its own `hreflang="pt-PT"`. Portugal searches "sopa de letras", not "caça palavras".

| # | URL | Main keyword | Volume (Portugal) | Date |
|---:|---|---|---:|---|
| 1 | `/sopa-de-letras` | sopa de letras (online game) | 4,100 + online 450 + online grátis 250 | 10/01/2027 |
| 2 | `/sopa-de-letras/para-imprimir` | sopa de letras para imprimir | 600 + PDF 250 + imprimir 150 | 18/02/2027 |
| 3 | `/sopa-de-letras/criar` | criar sopa de letras | 200 + fazer 250 + gerador 130 | 08/03/2027 |
| 4 | `/sopa-de-letras/criancas` | sopa de letras para crianças | 150 + 100 | 01/04/2027 |
| 5 | `/sopa-de-letras/ingles` | sopa de letras em inglês | 150 + 50 | 10/04/2027 |
| 6 | `/sopa-de-letras/natal` | sopa de letras natal | 100 + 90 | 16/10/2027 |

## 6. Blog posts (15 new)

Each post is 700–2000 words and links to the pages it supports.

| # | Slug | Main keyword | Volume | Date |
|---:|---|---|---:|---|
| 1 | `caca-palavras-ou-caca-palavras` | caça palavras tem hífen | 670 | 15/02/2027 |
| 2 | `beneficios-do-caca-palavras` | benefícios do caça palavras | <20 | 22/04/2027 |
| 3 | `como-fazer-caca-palavras-no-word` | caça palavras para imprimir word | 70 | 16/04/2027 |
| 4 | `caca-palavras-por-numero-de-palavras` | caça palavras com 20 / 50 / 100 palavras | 160 | 17/03/2027 |
| 5 | `caca-palavras-em-libras` | caça palavras em libras | 150 | 04/04/2027 |
| 6 | `caca-palavras-para-eja` | caça palavras EJA | 20 | 12/06/2027 |
| 7 | `caca-palavras-para-autistas` | caça palavras para autistas | <20 | 21/07/2027 |
| 8 | `caca-palavras-na-sala-de-aula-bncc` | caça palavras habilidades BNCC | <20 | 03/07/2027 |
| 9 | `caca-palavras-ou-cruzadinha` | caça palavras ou palavras cruzadas | <20 | 11/08/2027 |
| 10 | `dicas-para-achar-palavras-mais-rapido` | como achar palavras no caça palavras | <20 | 29/08/2027 |
| 11 | `historia-do-caca-palavras` | origem do caça palavras | <20 | 10/09/2027 |
| 12 | `caca-palavras-para-adolescentes` | caça palavras para adolescentes | 70 | 07/05/2027 |
| 13 | `caca-palavras-com-gabarito-como-corrigir` | caça palavras com gabarito | 50 | 22/05/2027 |
| 14 | `jogos-de-palavras-para-criancas` | jogos de palavras para crianças | (check before writing) | 25/09/2027 |
| 15 | `palavras-para-caca-palavras` | lista de palavras para caça palavras | (check before writing) | 07/10/2027 |

## Publishing calendar: one page every 3rd day

- **Pace:** one new page or post every 3rd day (two days off, publish on the third). That is about 10 pages a month.
- **Dates:** first page on 20/12/2026, last (128th) on 05/01/2028.
- **Pages a month:** 12/2026: 4 · 01/2027: 11 · 02/2027: 9 · 03/2027: 10 · 04/2027: 10 · 05/2027: 11 · 06/2027: 10 · 07/2027: 10 · 08/2027: 10 · 09/2027: 10 · 10/2027: 11 · 11/2027: 10 · 12/2027: 10 · 01/2028: 2.
- **Order:**
  - P1 pages come first.
  - Hub pages (`/portugues/ortografia`, `/matematica`, `/historia`…) come before their sub-pages.
  - Seasonal pages are placed 4–10 weeks before their date.
  - Late in the year, page types are mixed, so the 23 letter pages do not all go out in a row.
- **If a date is missed:** publish the next page on the next free day and move the rest back. Never let a seasonal page go live less than 4 weeks before its date; if it would, swap it with an earlier page.
- **Existing seasonal pages:** check them about 6 weeks before their date too (`/temas/carnaval`, `/temas/pascoa`, `/temas/dia-das-maes`, `/temas/festa-junina`, `/temas/folclore`, `/temas/natal`).
- **Calendar post:** in January 2027, add the 2027 dates to `/blog/calendario-caca-palavras-datas-comemorativas`. This is an update, not one of the 128.

Before publishing each page:

1. Check the Google top 10 for the main keyword.
2. Add the URL and keyword to `scripts/seo-keywords.json`.
3. Run `npm run build` and `npm run check:seo`. Both must pass.
4. After it is live, request indexing in Search Console (URL Inspection).

| # | Date | URL | Main keyword | Type | Notes |
|---:|---|---|---|---|---|
| 1 | 20/12/2026 | `/temas/volta-as-aulas` | caça palavras volta às aulas | Tema (data) | date: 01/02/2027 |
| 2 | 23/12/2026 | `/caca-palavras-para-imprimir/adultos` | caça palavras para imprimir adulto | Página principal |  |
| 3 | 26/12/2026 | `/5-ano` | caça palavras 5º ano | Página principal |  |
| 4 | 29/12/2026 | `/temas/dia-da-mulher` | caça palavras dia da mulher | Tema (data) | date: 08/03/2027 |
| 5 | 01/01/2027 | `/caca-palavras-para-imprimir/medio` | caça palavras para imprimir nível médio | Página principal |  |
| 6 | 04/01/2027 | `/portugues/ortografia` | caça palavras ortografia | Português |  |
| 7 | 07/01/2027 | `/matematica` | caça palavras de matemática | Matéria |  |
| 8 | 10/01/2027 | `/sopa-de-letras` | sopa de letras | Portugal |  |
| 9 | 13/01/2027 | `/temas/dia-da-agua` | caça palavras dia da água | Tema (data) | date: 22/03/2027 |
| 10 | 16/01/2027 | `/caca-palavras-para-imprimir/letra-grande` | caça palavras letra grande | Página principal |  |
| 11 | 19/01/2027 | `/temas/historias-biblicas` | caça palavras histórias bíblicas | Tema (data) | date: 28/03/2027 |
| 12 | 22/01/2027 | `/ciencias` | caça palavras de ciências | Matéria |  |
| 13 | 25/01/2027 | `/historia` | caça palavras de história | Matéria |  |
| 14 | 28/01/2027 | `/geografia` | caça palavras de geografia | Matéria |  |
| 15 | 31/01/2027 | `/6-ano` | caça palavras 6º ano | Página principal |  |
| 16 | 03/02/2027 | `/7-ano` | caça palavras 7º ano | Página principal |  |
| 17 | 06/02/2027 | `/educacao-fisica` | caça palavras educação física | Matéria |  |
| 18 | 09/02/2027 | `/temas/povos-indigenas` | caça palavras povos indígenas | Tema (data) | date: 19/04/2027 |
| 19 | 12/02/2027 | `/temas/tiradentes` | caça palavras Tiradentes | Tema (data) | date: 21/04/2027 |
| 20 | 15/02/2027 | `/blog/caca-palavras-ou-caca-palavras` | caça palavras tem hífen | Blog |  |
| 21 | 18/02/2027 | `/sopa-de-letras/para-imprimir` | sopa de letras para imprimir | Portugal |  |
| 22 | 21/02/2027 | `/temas/dia-do-trabalho` | caça palavras dia do trabalho | Tema (data) | date: 01/05/2027 |
| 23 | 24/02/2027 | `/portugues/silabas-simples` | caça palavras sílabas simples | Português |  |
| 24 | 27/02/2027 | `/portugues/silabas-complexas` | caça palavras sílabas complexas | Português |  |
| 25 | 02/03/2027 | `/portugues/substantivos` | caça palavras substantivos | Português |  |
| 26 | 05/03/2027 | `/temas/valores` | caça palavras valores humanos | Tema |  |
| 27 | 08/03/2027 | `/sopa-de-letras/criar` | criar sopa de letras | Portugal |  |
| 28 | 11/03/2027 | `/portugues/adjetivos` | caça palavras adjetivos | Português |  |
| 29 | 14/03/2027 | `/portugues/verbos` | caça palavras verbos | Português |  |
| 30 | 17/03/2027 | `/blog/caca-palavras-por-numero-de-palavras` | caça palavras com 20 / 50 / 100 palavras | Blog |  |
| 31 | 20/03/2027 | `/portugues/digrafos` | caça palavras dígrafos | Português |  |
| 32 | 23/03/2027 | `/temas/estados-do-brasil` | caça palavras estados do Brasil | Tema |  |
| 33 | 26/03/2027 | `/portugues/r-e-rr` | caça palavras com r e rr | Português |  |
| 34 | 29/03/2027 | `/temas/meio-ambiente` | caça palavras meio ambiente | Tema (data) | date: 05/06/2027 |
| 35 | 01/04/2027 | `/sopa-de-letras/criancas` | sopa de letras para crianças | Portugal |  |
| 36 | 04/04/2027 | `/blog/caca-palavras-em-libras` | caça palavras em libras | Blog |  |
| 37 | 07/04/2027 | `/portugues/adverbios` | caça palavras advérbios | Português |  |
| 38 | 10/04/2027 | `/sopa-de-letras/ingles` | sopa de letras em inglês | Portugal |  |
| 39 | 13/04/2027 | `/portugues/pronomes` | caça palavras pronomes | Português |  |
| 40 | 16/04/2027 | `/blog/como-fazer-caca-palavras-no-word` | caça palavras para imprimir word | Blog |  |
| 41 | 19/04/2027 | `/portugues/sinonimos-e-antonimos` | caça palavras sinônimos e antônimos | Português |  |
| 42 | 22/04/2027 | `/blog/beneficios-do-caca-palavras` | benefícios do caça palavras | Blog |  |
| 43 | 25/04/2027 | `/portugues/encontros-consonantais` | caça palavras encontro consonantal | Português |  |
| 44 | 28/04/2027 | `/portugues/letra-v` | caça palavras com a letra V | Português (letra) |  |
| 45 | 01/05/2027 | `/historia/roma-antiga` | caça palavras Roma Antiga | Matéria (sub-página) |  |
| 46 | 04/05/2027 | `/temas/emocoes` | caça palavras das emoções | Tema |  |
| 47 | 07/05/2027 | `/blog/caca-palavras-para-adolescentes` | caça palavras para adolescentes | Blog |  |
| 48 | 10/05/2027 | `/8-ano` | caça palavras 8º ano | Página principal |  |
| 49 | 13/05/2027 | `/portugues/letra-c` | caça palavras com a letra C | Português (letra) |  |
| 50 | 16/05/2027 | `/ciencias/quimica` | caça palavras de química | Matéria (sub-página) |  |
| 51 | 19/05/2027 | `/temas/sistema-solar` | caça palavras sistema solar | Tema |  |
| 52 | 22/05/2027 | `/blog/caca-palavras-com-gabarito-como-corrigir` | caça palavras com gabarito | Blog |  |
| 53 | 25/05/2027 | `/artes` | caça palavras de artes | Página principal |  |
| 54 | 28/05/2027 | `/portugues/letra-j` | caça palavras com a letra J | Português (letra) |  |
| 55 | 31/05/2027 | `/temas/dia-dos-pais` | caça palavras dia dos pais | Tema (data) | date: 08/08/2027 |
| 56 | 03/06/2027 | `/temas/dia-do-estudante` | caça palavras dia do estudante | Tema (data) | date: 11/08/2027 |
| 57 | 06/06/2027 | `/geografia/biomas-brasileiros` | caça palavras biomas brasileiros | Matéria (sub-página) |  |
| 58 | 09/06/2027 | `/temas/alimentacao-saudavel` | caça palavras alimentação saudável | Tema |  |
| 59 | 12/06/2027 | `/blog/caca-palavras-para-eja` | caça palavras EJA | Blog |  |
| 60 | 15/06/2027 | `/9-ano` | caça palavras 9º ano | Página principal |  |
| 61 | 18/06/2027 | `/portugues/letra-r` | caça palavras com a letra R | Português (letra) |  |
| 62 | 21/06/2027 | `/matematica/tabuada-e-multiplicacao` | caça palavras tabuada | Matéria (sub-página) |  |
| 63 | 24/06/2027 | `/temas/setembro-amarelo` | caça palavras setembro amarelo | Tema (data) | date: 01/09/2027 |
| 64 | 27/06/2027 | `/temas/instrumentos-musicais` | caça palavras instrumentos musicais | Tema |  |
| 65 | 30/06/2027 | `/temas/independencia-do-brasil` | caça palavras independência do Brasil | Tema (data) | date: 07/09/2027 |
| 66 | 03/07/2027 | `/blog/caca-palavras-na-sala-de-aula-bncc` | caça palavras habilidades BNCC | Blog |  |
| 67 | 06/07/2027 | `/portugues/letra-g` | caça palavras com a letra G | Português (letra) |  |
| 68 | 09/07/2027 | `/ciencias/celulas` | caça palavras células | Matéria (sub-página) |  |
| 69 | 12/07/2027 | `/temas/brincadeiras` | caça palavras brincadeiras populares | Tema |  |
| 70 | 15/07/2027 | `/temas/dia-da-arvore` | caça palavras dia da árvore | Tema (data) | date: 21/09/2027 |
| 71 | 18/07/2027 | `/temas/primavera` | caça palavras primavera | Tema (data) | date: 23/09/2027 |
| 72 | 21/07/2027 | `/blog/caca-palavras-para-autistas` | caça palavras para autistas | Blog |  |
| 73 | 24/07/2027 | `/temas/outubro-rosa` | caça palavras outubro rosa | Tema (data) | date: 01/10/2027 |
| 74 | 27/07/2027 | `/portugues/letra-m` | caça palavras com a letra M | Português (letra) |  |
| 75 | 30/07/2027 | `/historia/reforma-protestante` | caça palavras reforma protestante | Matéria (sub-página) |  |
| 76 | 02/08/2027 | `/temas/tecnologia` | caça palavras tecnologia | Tema |  |
| 77 | 05/08/2027 | `/temas/dia-das-criancas` | caça palavras dia das crianças | Tema (data) | date: 12/10/2027 |
| 78 | 08/08/2027 | `/temas/dia-do-professor` | caça palavras dia do professor | Tema (data) | date: 15/10/2027 |
| 79 | 11/08/2027 | `/blog/caca-palavras-ou-cruzadinha` | caça palavras ou palavras cruzadas | Blog |  |
| 80 | 14/08/2027 | `/portugues/letra-b` | caça palavras com a letra B | Português (letra) |  |
| 81 | 17/08/2027 | `/geografia/urbanizacao` | caça palavras urbanização | Matéria (sub-página) |  |
| 82 | 20/08/2027 | `/temas/familia` | caça palavras família | Tema |  |
| 83 | 23/08/2027 | `/temas/halloween` | caça palavras halloween | Tema (data) | date: 31/10/2027 |
| 84 | 26/08/2027 | `/temas/novembro-azul` | caça palavras novembro azul | Tema (data) | date: 01/11/2027 |
| 85 | 29/08/2027 | `/blog/dicas-para-achar-palavras-mais-rapido` | como achar palavras no caça palavras | Blog |  |
| 86 | 01/09/2027 | `/portugues/letra-t` | caça palavras com a letra T | Português (letra) |  |
| 87 | 04/09/2027 | `/historia/revolucao-industrial` | caça palavras revolução industrial | Matéria (sub-página) |  |
| 88 | 07/09/2027 | `/temas/cha-de-bebe` | caça palavras chá de bebê | Tema |  |
| 89 | 10/09/2027 | `/blog/historia-do-caca-palavras` | origem do caça palavras | Blog |  |
| 90 | 13/09/2027 | `/temas/consciencia-negra` | caça palavras consciência negra | Tema (data) | date: 20/11/2027 |
| 91 | 16/09/2027 | `/portugues/letra-d` | caça palavras com a letra D | Português (letra) |  |
| 92 | 19/09/2027 | `/geografia/regioes-do-brasil` | caça palavras regiões do Brasil | Matéria (sub-página) |  |
| 93 | 22/09/2027 | `/temas/dias-da-semana` | caça palavras dias da semana | Tema |  |
| 94 | 25/09/2027 | `/blog/jogos-de-palavras-para-criancas` | jogos de palavras para crianças | Blog |  |
| 95 | 28/09/2027 | `/portugues/letra-x` | caça palavras com a letra X | Português (letra) |  |
| 96 | 01/10/2027 | `/ciencias/sistemas-do-corpo-humano` | caça palavras sistema digestório | Matéria (sub-página) |  |
| 97 | 04/10/2027 | `/temas/meses-do-ano` | caça palavras meses do ano | Tema |  |
| 98 | 07/10/2027 | `/blog/palavras-para-caca-palavras` | lista de palavras para caça palavras | Blog |  |
| 99 | 10/10/2027 | `/portugues/letra-a` | caça palavras com a letra A | Português (letra) |  |
| 100 | 13/10/2027 | `/historia/guerra-fria` | caça palavras guerra fria | Matéria (sub-página) |  |
| 101 | 16/10/2027 | `/sopa-de-letras/natal` | sopa de letras natal | Tema (data) | date: 25/12/2027 |
| 102 | 19/10/2027 | `/temas/higiene` | caça palavras higiene pessoal | Tema |  |
| 103 | 22/10/2027 | `/portugues/letra-e` | caça palavras com a letra E | Português (letra) |  |
| 104 | 25/10/2027 | `/temas/ano-novo` | caça palavras ano novo | Tema (data) | date: 01/01/2028 |
| 105 | 28/10/2027 | `/matematica/numeros` | caça palavras números | Matéria (sub-página) |  |
| 106 | 31/10/2027 | `/temas/transito` | caça palavras trânsito | Tema |  |
| 107 | 03/11/2027 | `/portugues/letra-f` | caça palavras com a letra F | Português (letra) |  |
| 108 | 06/11/2027 | `/historia/revolucao-francesa` | caça palavras revolução francesa | Matéria (sub-página) |  |
| 109 | 09/11/2027 | `/temas/dinossauros` | caça palavras dinossauros | Tema |  |
| 110 | 12/11/2027 | `/portugues/letra-h` | caça palavras com a letra H | Português (letra) |  |
| 111 | 15/11/2027 | `/geografia/continentes` | caça palavras continentes | Matéria (sub-página) |  |
| 112 | 18/11/2027 | `/temas/fabulas` | caça palavras fábulas | Tema |  |
| 113 | 21/11/2027 | `/portugues/letra-i` | caça palavras com a letra I | Português (letra) |  |
| 114 | 24/11/2027 | `/historia/grecia-antiga` | caça palavras Grécia Antiga | Matéria (sub-página) |  |
| 115 | 27/11/2027 | `/portugues/letra-l` | caça palavras com a letra L | Português (letra) |  |
| 116 | 30/11/2027 | `/ciencias/agua` | caça palavras sobre a água | Matéria (sub-página) |  |
| 117 | 03/12/2027 | `/portugues/letra-n` | caça palavras com a letra N | Português (letra) |  |
| 118 | 06/12/2027 | `/historia/egito-antigo` | caça palavras Egito Antigo | Matéria (sub-página) |  |
| 119 | 09/12/2027 | `/portugues/letra-o` | caça palavras com a letra O | Português (letra) |  |
| 120 | 12/12/2027 | `/matematica/geometria` | caça palavras geometria | Matéria (sub-página) |  |
| 121 | 15/12/2027 | `/portugues/letra-p` | caça palavras com a letra P | Português (letra) |  |
| 122 | 18/12/2027 | `/historia/idade-media` | caça palavras Idade Média | Matéria (sub-página) |  |
| 123 | 21/12/2027 | `/portugues/letra-q` | caça palavras com a letra Q | Português (letra) |  |
| 124 | 24/12/2027 | `/historia/era-vargas` | caça palavras Era Vargas | Matéria (sub-página) |  |
| 125 | 27/12/2027 | `/portugues/letra-s` | caça palavras com a letra S | Português (letra) |  |
| 126 | 30/12/2027 | `/historia/mesopotamia` | caça palavras Mesopotâmia | Matéria (sub-página) |  |
| 127 | 02/01/2028 | `/portugues/letra-u` | caça palavras com a letra U | Português (letra) |  |
| 128 | 05/01/2028 | `/portugues/letra-z` | caça palavras com a letra Z | Português (letra) |  |

## Cannibalization rules for the new pages

- `/caca-palavras-para-idosos` is **not** a new page. The blog post `/blog/caca-palavras-para-idosos` already targets that keyword: grow that post instead (280 searches in its cluster).
- `/portugues` keeps "caça palavras português". The sub-pages each target one narrow topic (a letter, a dígrafo, a word class) and link back to the hub.
- `/infantil` keeps "caça palavras infantil" and alfabetização stays with its blog post. `/1-ano` to `/5-ano` keep the school-year keywords.
- `/dificil` (play online) and `/caca-palavras-para-imprimir/dificil` (print) stay split by intent, as now. `/caca-palavras-para-imprimir/medio` and `/adultos` follow the same pattern.
- `/temas/biblico` keeps "caça palavras bíblico". `/temas/historias-biblicas` targets the story names (Jonas, 10 mandamentos, José do Egito).
