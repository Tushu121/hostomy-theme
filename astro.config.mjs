import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://example.com',
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 9000,
    host: true,
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/src/components/after-service/**', '**/after-service/**'],
      },
    },
  },
  integrations: [tailwind({ applyBaseStyles: false })],
});
