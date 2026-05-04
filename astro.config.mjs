// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server', // INDISPENSABLE pour le dynamisme (SSR)
  adapter: vercel(), // Indique à Astro de compiler pour Vercel

  vite: {
    plugins: [tailwindcss()]
  }
});