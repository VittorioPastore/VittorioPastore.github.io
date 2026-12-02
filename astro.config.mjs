import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Pages that are not about anything a search should lead to: the boot menu, the memory-test game, the
// low-graphics copy of the home page, the project template, and the old address of a post that now redirects.
const unlisted = ['/boot', '/memorytest', '/safegraphics', '/project', '/bones-seed-in-92-bytes'];

export default defineConfig({
  integrations: [
    tailwind(),
    react(),
    sitemap({ filter: page => !unlisted.includes(new URL(page).pathname.replace(/\/$/, '')) }),
  ],
  server: {
    host: true
  },
  site: 'https://www.vittoriopastore.com',
  // The post was first published under this address.
  redirects: {
    '/bones-seed-in-92-bytes': '/bones-seed-on-a-5070',
  },
  //base: 'Portfolio',
});