// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// Last change date for the sitemap: the blog's own dates; for other pages, the last commit
// that touched the page's own source (template + data), or today if it has uncommitted edits.
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
/** @param {string[]} args */
const git = (args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
};
/** @param {string[]} files */
const sourceDate = (files) => {
  const existing = files.filter((f) => existsSync(f));
  if (!existing.length) return TODAY;
  if (git(['status', '--porcelain', '--', ...existing])) return TODAY;
  return git(['log', '-1', '--format=%cs', '--', ...existing]) || TODAY;
};
/** @param {string} path @returns {string[]} */
const pageSources = (path) => {
  if (path === '/') return ['src/pages/index.astro'];
  if (path.startsWith('/temas/')) return ['src/pages/temas/[tema].astro', 'src/data/themes.ts'];
  if (/^\/\d-ano$/.test(path)) return ['src/pages/[serie].astro', 'src/data/school.ts'];
  return [`src/pages${path}.astro`, `src/pages${path}/index.astro`];
};
const postDates = Object.fromEntries(
  readdirSync('src/content/blog')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(`src/content/blog/${f}`, 'utf8');
      const date = (fm.match(/^updated:\s*(\S+)/m) ?? fm.match(/^date:\s*(\S+)/m))?.[1];
      return [`/blog/${f.replace(/\.md$/, '')}`, date];
    }),
);

export default defineConfig({
  site: 'https://cacapalavrasonline.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [preact(), sitemap({
      filter: (page) => !page.includes('/jogar'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        return { ...item, lastmod: postDates[path] ?? sourceDate(pageSources(path)) };
      },
    })],
});
