import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'astro/config';
import {rehypeCodeBlock} from './src/lib/rehype-code-block';
import {ebonySlateTheme} from './src/lib/shiki-theme';

export default defineConfig({
  site: 'https://ka.milsuhak.dev',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: ebonySlateTheme,
    },
    rehypePlugins: [rehypeCodeBlock],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
