import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

import icon from 'astro-icon';

import { satteri } from '@astrojs/markdown-satteri';

/**
 * Opens absolute links in Markdown content in a new tab, like the Source Code and Demo links in
 * src/pages/collections/[id].astro. Relative links stay in the same tab.
 */
const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//.test(href)) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener noreferrer');
    },
  },
};

// https://astro.build/config
export default defineConfig({
  build: {
    // NOTE: github doesn't build folders with `_` prefix.
    // Ref: https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll#configuring-jekyll-in-your-github-pages-site
    assets: 'assets',
    format: 'file',
  },
  site: 'https://s890081tonyhsu.github.io',
  // Astro 7 defaults to 'jsx', which drops whitespace between text and inline elements on
  // separate lines (e.g. "Source Code:" + <a>). Keep the lossless HTML behavior instead.
  compressHTML: true,
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
  integrations: [icon(), sitemap()],
});