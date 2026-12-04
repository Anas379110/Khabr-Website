import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://khabr-website.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
