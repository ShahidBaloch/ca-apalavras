// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Last change date for the sitemap: the blog's own dates, the build date for the rest.
const BUILD_DATE = new Date().toISOString().slice(0, 10);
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
        return { ...item, lastmod: postDates[path] ?? BUILD_DATE };
      },
    })],
});
