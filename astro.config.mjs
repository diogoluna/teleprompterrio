import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGhPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGhPages ? 'https://diogoluna.github.io' : 'https://teleprompterrio.com.br',
  base: isGhPages ? '/teleprompterrio' : '/',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt-BR',
        locales: { 'pt-BR': 'pt-BR' },
      },
    }),
  ],
});
