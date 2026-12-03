// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const isDev = process.argv.includes('dev');

/**
 * Workaround for an Astro 7 build bug: images placed inside a post's body
 * (Markdoc) are written to dist/.prerender/_astro/ but never moved to
 * dist/_astro/, so `astro build` fails with ENOENT while optimising them.
 * This copies those images across before Astro generates the pages.
 * Safe to remove once Astro fixes it (try a build without it).
 * @returns {import('astro').AstroIntegration}
 */
function keepPostBodyImages() {
  const IMAGE = /\.(png|jpe?g|webp|avif|gif|svg|tiff?)$/i;
  return {
    name: 'keep-post-body-images',
    hooks: {
      'astro:config:setup': ({ config, command, updateConfig }) => {
        if (command !== 'build') return;
        const clientDir = fileURLToPath(config.output === 'server' ? config.build.client : config.outDir);
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'keep-post-body-images',
                writeBundle(options, bundle) {
                  if (this.environment?.name !== 'prerender' || !options.dir) return;
                  for (const file of Object.values(bundle)) {
                    if (file.type !== 'asset' || !IMAGE.test(file.fileName)) continue;
                    const to = path.join(clientDir, file.fileName);
                    if (fs.existsSync(to)) continue;
                    fs.mkdirSync(path.dirname(to), { recursive: true });
                    fs.copyFileSync(path.join(options.dir, file.fileName), to);
                  }
                },
              },
            ],
          },
        });
      },
    },
  };
}

/**
 * Puts a username and password in front of the Keystatic CMS on this computer
 * (`npm run dev`): a sign-in page at /cms-login, and middleware that sends
 * anyone not signed in there. The credentials live in .env (CMS_USERNAME,
 * CMS_PASSWORD). See src/cms/. The live site uses GitHub sign-in instead.
 * @returns {import('astro').AstroIntegration}
 */
function cmsLogin() {
  return {
    name: 'cms-login',
    hooks: {
      'astro:config:setup': ({ addMiddleware, injectRoute }) => {
        addMiddleware({ entrypoint: new URL('./src/cms/middleware.ts', import.meta.url), order: 'pre' });
        injectRoute({ pattern: '/cms-login', entrypoint: new URL('./src/cms/login.astro', import.meta.url), prerender: false });
      },
    },
  };
}

export default defineConfig({
  // Hosted free on Vercel (Hobby plan), which rebuilds the site on every push
  // to main. Pages are still built as static files; only the CMS (/keystatic)
  // runs as a small server function. Vercel provides the site's address.
  site: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined,
  adapter: vercel(),
  integrations: [
    react(),
    markdoc(),
    keepPostBodyImages(),
    // The CMS runs on the live site too (signing in with GitHub there).
    keystatic(),
    // The username/password sign-in is only for the CMS on this computer.
    ...(isDev ? [cmsLogin()] : []),
  ],
  // Fonts from the Figma template, downloaded at build time and self-hosted.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [300, 400, 500],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
});
