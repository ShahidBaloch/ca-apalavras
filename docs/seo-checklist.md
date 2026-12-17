# SEO checklist (every page)

Use this before you publish a new page or after you edit an old one.
Most rules are checked in code: run `npm run build` and then `npm run check:seo` (`scripts/seo-check.mjs`).
Rules marked **(manual)** need a person or an outside tool.

Each page's main keyword lives in `scripts/seo-keywords.json`. A new page has to be added there, or the check fails.
Keyword research and the page plan: [keyword-research.md](keyword-research.md) and [keywords.csv](keywords.csv).

## 1. Keywords

1. **Pick keywords by difficulty (manual).**
   - Easy (KD 0–20): target these first with new pages, for quick wins. Almost every "caça palavras" keyword in Brazil is KD 0–10.
   - Medium (KD 21–40): target these once the site has some authority.
   - High (KD 41+): main pages only, backed by strong internal links.
   - Take volume and KD from Ahrefs (Brazil database, or Portugal for "sopa de letras"). Never invent a volume.
2. **One page = one main keyword.** Two pages must never target the same keyword (keyword cannibalization).
   - Code: `seo-keywords.json` maps one URL to one keyword, and the check warns about duplicate titles and descriptions.
3. **Topical map.** Plan every subtopic of a main topic (hub → spoke pages). Every spoke links back to its hub.
4. **Search intent (manual).** Look at Google's top 10 first: does the searcher want a game, a printable sheet or a guide? Build the page in the format Google already ranks.
5. **Secondary keywords.** Use 5–10 related keywords and synonyms naturally in headings and text.

## 2. Content

1. **Unique content (manual).** A plagiarism check shows 0% copied. No duplicate content between pages of this site either.
2. **Canonical tag.** Every page points to its own URL (`rel="canonical"`). *Code.*
3. **User first.** Answer the visitor's question in the first 2–3 lines, then go into detail.
4. **Full topic coverage.** Answer every question a visitor might have, including "People Also Ask", with an FAQ section.
5. **Semantic optimisation.** Use related terms, entities and synonyms, not the same keyword over and over.
6. **Language quality.**
   - Native Brazilian Portuguese (pt-BR), with one spelling style. Portuguese from Portugal only on `/sopa-de-letras` pages.
   - In titles, H1, H2 and FAQ questions write "caça palavras" (how people search). In body text write "caça-palavras" (correct spelling).
   - No spelling or grammar mistakes (manual).
   - Active voice in about 90% of sentences (manual).
   - Short sentences: under 20 words on average. *Code.*
7. **Length.** 400–1200 words of prose on a page, 700–2000 in a blog post. *Code checks pages.*
8. **Human tone (manual).** No AI-sounding copy. Use real examples, real numbers and honest information.
9. **Freshness.** When you edit a blog post, update `dateModified`. Never fake a date.

## 3. On-page SEO

1. **Title tag.** Contains the main keyword, preferably near the start. 50–60 characters (never over 65). *Code.*
2. **H1.** Only one per page. It matches the keyword and stays close to the title. *Code.*
3. **Meta description.** 140–160 characters, with the keyword and a call to action (jogue, imprima, crie…). *Code.*
4. **First paragraph.** The main keyword appears in the first 100 words. *Code.*
5. **Headings.** At least one H2 contains "caça palavras". No skipped heading levels. *Code.*
6. **Keyword density.** 0.4%–0.95%. No keyword stuffing. *Code.*
7. **Image alt text.** Every image has descriptive alt text, and the keyword appears in at least one. *Code.*
8. **URL slug.** Short, lowercase, no accents, contains the keyword (e.g. `/temas/natal`). *Code.*
9. **Schema / structured data.**
   - JSON-LD parses without errors. *Code.* Zero errors in Google's Rich Results Test (manual).
   - Use the type that fits the page: WebApplication, Article, FAQPage, BreadcrumbList or HowTo.
   - Image schema includes `license`, `acquireLicensePage` and `copyrightNotice`. *Code.*
10. **Internal links.** 3–10 relevant internal links in the page content, with descriptive anchor text. Every page gets at least one link from another page (no orphan pages). *Code.*
11. **External links.** 1–3 links to authoritative sources (BNCC/MEC, Wikipedia, IBGE). Each must open with status 200. *Code: `npm run check:seo -- --external`.*

## 4. Technical SEO

1. **Speed (manual, Lighthouse).**
   - Lighthouse mobile performance 96+.
   - LCP under 2.5 s, CLS under 0.1, INP under 200 ms.
2. **HTTPS.** Whole site on HTTPS, no mixed content (Cloudflare Pages).
3. **Mobile responsive (manual).** Works on every screen size, readable text, buttons easy to tap.
4. **robots.txt.** Important pages aren't blocked, and it links to the sitemap. *Code.*
5. **XML sitemap.**
   - Lists only indexable pages. *Code.*
   - Submitted in Search Console (manual).
6. **No broken links.** No 404s and no broken internal links. *Code.*
7. **Redirects.** Keep them to a minimum: no chains (A→B→C), no loops. Use 301 for permanent moves (`public/_redirects`).
8. **Indexing (manual).** Watch the Search Console page indexing report. Use noindex only on purpose.
9. **Clean HTML.** `<!doctype html>`, `lang="pt-BR"`, no duplicate IDs, no hidden or spammy text. *Code.*
10. **Accessibility.** Lighthouse accessibility 100, good color contrast, labels on buttons and fields (manual).

## 5. Before and after publishing

1. Open the page in a real browser on mobile and desktop, as a visitor would. Confirm the game, printing and every button work.
2. Run `npm run build` and then `npm run check:seo`. Both must pass with 0 errors.
3. Check Search Console messages every week (errors, structured data issues, manual actions).
4. After a change, resubmit the sitemap and request indexing for the important pages with URL Inspection.
5. Check rankings and traffic every month (Ahrefs / Search Console). Improve pages at positions 11–20 first, since they can reach page one fastest.
