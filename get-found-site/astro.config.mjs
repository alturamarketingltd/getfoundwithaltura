import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://getfoundwithaltura.com',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
