# Page checkpoints (any site, every new or rewritten page)

These checkpoints work for any site and any language. Fill in the project's own values once, at the top of the project's copy:

| Setting | Example |
|---|---|
| Language and spelling | American English / Brazilian Portuguese (pt-BR) / British English |
| Target countries | US top 20, plus UK, CA, AU, IN top 10 |
| Keyword tool | Ahrefs, Semrush, Moz or Keywords Everywhere |
| Build command | `npm run build` |
| Project check commands | `npm run check:seo`, link checker, HTML validator |
| Trailing slash style | `/page/` or `/page` (use one style everywhere) |
| Length limits | 400–1200 words for pages, 700–2000 for blog posts |

## 1. Research

- [ ] Pull the main keyword's data from the keyword tool: KD, volume in each target country, global volume, parent topic, matching terms and questions.
- [ ] Never invent a volume. Write "no data" when the tool has none.
- [ ] Collect "People also ask", "People also search for" and the AI Overview points from Google in each target country.
- [ ] Read the top 10–20 results in the main country, and the top 10 in the other target countries.
- [ ] Note each competitor's H1/H2/H3, word count, FAQs and unique points.
- [ ] Look at the format Google ranks (tool, list, guide, printable, video) and build the page in that format.
- [ ] List the topical keywords and entities that appear on most top pages.
- [ ] Gap check: which topics competitors cover that we don't.
- [ ] Check that no other page on our site targets the same keyword (cannibalization).
- [ ] Save the research in `docs/<page>-serp-research.md`.

## 2. On-page SEO

- [ ] Title 50–60 characters (never over 65), with the keyword near the start.
- [ ] Meta description 140–160 characters, with the keyword, a clear benefit and a call to action.
- [ ] One H1 that contains the keyword and stays close to the title.
- [ ] Keyword in the first 100 words.
- [ ] Keyword in at least one H2.
- [ ] Main keyword density 0.4–0.95%. Secondary keywords also under 0.95%.
- [ ] Short, lowercase URL slug with the keyword, no accents or stop words.
- [ ] Canonical URL pointing to the page itself, in the site's trailing slash style.
- [ ] `hreflang` tags if the site has more than one language or country version.
- [ ] 3–10 internal links with descriptive anchor text, and at least one link to this page from another page.
- [ ] 1–3 external links to trusted sources, each returning status 200.
- [ ] Every image has alt text that describes it, and the keyword appears in at least one.
- [ ] The page's own share image (Open Graph) with width and height set.
- [ ] `updated` / `dateModified` set to today's date, with no duplicate date keys. Never fake a date.

## 3. HTML structure

- [ ] All tags balanced, no stray or broken markup.
- [ ] `<!doctype html>` and the correct `lang` attribute.
- [ ] Headings in order (H1 → H2 → H3), no skipped levels.
- [ ] No duplicate IDs. Every `aria-labelledby` and `for` points to a real ID.
- [ ] Tables have `<thead>` and `scope` on header cells.
- [ ] Lists use `<ul>`/`<ol>`, not line breaks.
- [ ] Buttons and form fields have labels. Icon-only buttons have an accessible name.
- [ ] Interactive scripts load only where the page needs them (no unneeded JavaScript).

## 4. Schema

- [ ] The right type for the page: WebApplication, Article, BlogPosting, Product, HowTo, etc.
- [ ] BreadcrumbList on every page except the home page.
- [ ] FAQPage questions and answers exactly match the FAQs shown on the page.
- [ ] Images in schema carry `license`, `acquireLicensePage`, `creator` and `copyrightNotice`.
- [ ] `dateModified` matches the page's `updated` date.
- [ ] Zero errors in Google's Rich Results Test.

## 5. Content quality

- [ ] Answers the search intent on the first screen.
- [ ] Covers every topic from the gap check, without padding.
- [ ] Length close to the top results, and only as long as the content needs (within the project's limits).
- [ ] Native language quality, with one spelling style for the whole site.
- [ ] Human tone: short sentences (under 20 words on average), active voice (about 90%), plain words.
- [ ] No AI-sounding words, no em dashes, no keyword stuffing in headings.
- [ ] Every fact is checked, and nothing contradicts the rest of the page or the site.
- [ ] Examples and names are original. No famous or trademarked names unless the page is about them.
- [ ] Not a near copy of another page on the site (no doorway pages).

## 6. Build and checks

- [ ] The build passes.
- [ ] The project's check commands pass with 0 errors.
- [ ] Keyword density checked for the main and secondary keywords.
- [ ] HTML/SEO audit: 0 failures.
- [ ] No broken internal or external links.
- [ ] Lighthouse mobile 90+ (performance, accessibility, best practices, SEO). LCP under 2.5 s, CLS under 0.1.
- [ ] The page is in the sitemap, with an up-to-date `lastmod`.

## 7. Review and publish

- [ ] Review the diff and fix every finding.
- [ ] Visitor check: open the page on mobile and desktop and read it top to bottom. Every button and tool works.
- [ ] Commit with a clear message and push (only after approval).
- [ ] After deploy, check the live URL: status 200, title, canonical, schema and share image.
- [ ] Request indexing in Search Console (URL Inspection).

## 8. After publishing (Search Console)

- [ ] Watch the Page indexing report: "Discovered" / "Crawled – currently not indexed".
- [ ] Check Enhancements (FAQ, breadcrumbs, image metadata) for new warnings.
- [ ] Use "Validate fix" after fixing any reported issue.
- [ ] Check Crawl Stats for 404s and redirect chains.
- [ ] After 4–8 weeks, check the page's queries in Performance. Improve it if it sits at positions 11–20.
