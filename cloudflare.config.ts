import { defineConfig } from 'cf/config';

export default defineConfig((ctx) => ({
  worker: {
    name: 'ror-tk-gg',
    compatibilityDate: '2026-04-21',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
    },
    // Worker Previews (`pnpm run deploy:preview`) are served from workers.dev
    // Preview URLs (https://<preview>-ror-tk-gg.<subdomain>.workers.dev).
    previewUrls: true,
    // The ror.tk.gg custom domain only targets production, never Previews.
    ...(ctx.isPreview ? {} : { domains: ['ror.tk.gg'] }),
  },
}));
