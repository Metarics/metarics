import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import svelte from '@astrojs/svelte';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// @ts-check
export default defineConfig(/** @type {import('astro').AstroUserConfig} */{
  output: 'server',
  site: 'https://metarics.nandanvarma.com',
  integrations: [
    mdx(),
    react(),
    svelte(),
    icon(),
    sitemap()
  ],
  vite: {
    resolve: {
      alias: {
        '$': path.resolve(__dirname, './src')
      }
    }
  },
  adapter: vercel()
});
