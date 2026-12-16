# Caça Palavras Online (Astro + Preact)

Static site for the "caça palavras" keyword cluster (BR + PT). Domain configured: `cacapalavrasonline.com` (change `site` in `astro.config.mjs` and `src/data/site.ts` if you register another).

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
npx astro check   # type check
```

## Page map → keyword clusters

| URL | Cluster / intent | What's on it |
|---|---|---|
| `/` | A: caça palavras, online, grátis, jogo | Game above the fold: level switch (fácil/médio/difícil), theme select, timer, hint, A−/A+ letter size |
| `/caca-palavras-para-imprimir` | B: para imprimir, com gabarito, pdf | 10 A4 sheets with answer key, print one/all, "save as PDF" |
| `/caca-palavras-para-imprimir/dificil` | B: difícil para imprimir | 15×15 and 18×18 sheets |
| `/criar-caca-palavras` | C: criar / gerador / criador | Creator: own words, size 6–20, directions, lowercase, print with answer key, share link |
| `/facil`, `/dificil` | D: fácil / difícil | Game at fixed level + sheets |
| `/infantil` | E: infantil | Kids themes, big letters, 9×9 sheets |
| `/1-ano` … `/4-ano` | E: Nº ano | 6 sheets per grade (grid size and directions rise each year) + game |
| `/portugues`, `/ingles` | F: português / em inglês | Subject sets; English shows translations |
| `/temas`, `/temas/{tema}` | G: seasonal + topics | 20 themes (Natal, Copa, Páscoa, Dia das Mães, Festa Junina, Folclore, Carnaval, Bíblico…) |
| `/jogar#…` | share links (noindex) | Plays a puzzle from a creator or sheet link |

## How it works

- `src/lib/puzzle.ts`: a seeded generator that always gives the same grid for the same seed. Static sheets are generated at build time, so the HTML is crawlable. Share links store the word list and seed in the URL hash.
- `src/components/WordSearchGame.tsx`: a Preact island. You can drag across the letters or tap the first and last letter. The direction snaps to the nearest of the 8 directions.
- `src/components/Sheet.tsx`: a printable sheet. Astro renders it with no JavaScript, and the creator island reuses it.
- Print CSS (`src/styles/global.css`): A4 pages, one sheet per page. The answer key prints on its own page.
- Word lists: `src/data/themes.ts` and `src/data/school.ts`. To add a theme, add one object there and the page, sitemap entry and footer link are created for you.
- SEO: canonical, OG image, hreflang `pt`, JSON-LD (WebSite, WebApplication, BreadcrumbList, FAQPage), sitemap and robots.txt.

## AdSense

Copy `.env.example` to `.env` and set `PUBLIC_ADSENSE_CLIENT` and `PUBLIC_ADSENSE_SLOT`. Leave them empty and no ad code is rendered.
