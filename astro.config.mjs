import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

const isDev = process.env.NODE_ENV === 'development';

export default defineConfig({
  output: 'server',
  adapter: isDev ? node({ mode: 'standalone' }) : vercel(),
  vite: {
    plugins: [tailwindcss()]
  }
});