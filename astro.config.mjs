// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// URL pública del sitio (necesaria para canonical, hreflang y Open Graph).
// Defínela en `.env` con SITE_URL cuando tengas el dominio definitivo.
const site = env.SITE_URL || 'http://localhost:4321';
// Para GitHub Pages en un repo de proyecto usa BASE_PATH=/Portafolio
const base = env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
