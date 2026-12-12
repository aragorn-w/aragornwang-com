// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Fontsource's latin and latin-ext subset ranges. The local provider does not
// infer ranges, so every face below names its subset's range explicitly.
/** @type {[string, ...string[]]} */
const LATIN = [
  'U+0000-00FF',
  'U+0131',
  'U+0152-0153',
  'U+02BB-02BC',
  'U+02C6',
  'U+02DA',
  'U+02DC',
  'U+0304',
  'U+0308',
  'U+0329',
  'U+2000-206F',
  'U+20AC',
  'U+2122',
  'U+2191',
  'U+2193',
  'U+2212',
  'U+2215',
  'U+FEFF',
  'U+FFFD',
];
/** @type {[string, ...string[]]} */
const LATIN_EXT = [
  'U+0100-02BA',
  'U+02BD-02C5',
  'U+02C7-02CC',
  'U+02CE-02D7',
  'U+02DD-02FF',
  'U+0304',
  'U+0308',
  'U+0329',
  'U+1D00-1DBF',
  'U+1E00-1E9F',
  'U+1EF2-1EFF',
  'U+2020',
  'U+20A0-20AB',
  'U+20AD-20C0',
  'U+2113',
  'U+2C60-2C7F',
  'U+A720-A7FF',
];

// https://astro.build/config
export default defineConfig({
  site: 'https://aragornwang.com',
  integrations: [mdx(), sitemap()],

  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements. That silently glues rendered text together, e.g. the
  // experience-card meta line rendering "Mountain View, CA·4 mos" instead of
  // "Mountain View, CA · 4 mos". `true` keeps the Astro 6 behavior.
  compressHTML: true,

  fonts: [
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      provider: fontProviders.local(),
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      options: {
        // The latin 400 normal face is deliberately first. Astro keeps one set
        // of fallback metrics per family, taken from the first face listed.
        // For JetBrains Mono the latin and latin-ext files currently measure
        // the same (size-adjust 99.98% either way), so here this is a
        // precaution; for Newsreader the order is load-bearing, see below.
        variants: [
          {
            // latin 400 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-400-normal.woff2'],
            weight: 400,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 400 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-400-normal.woff2'],
            weight: 400,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 500 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-500-normal.woff2'],
            weight: 500,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 500 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-500-normal.woff2'],
            weight: 500,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 700 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-700-normal.woff2'],
            weight: 700,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 700 normal
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-700-normal.woff2'],
            weight: 700,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 400 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-400-italic.woff2'],
            weight: 400,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 400 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-400-italic.woff2'],
            weight: 400,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 500 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-500-italic.woff2'],
            weight: 500,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 500 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-500-italic.woff2'],
            weight: 500,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 700 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-700-italic.woff2'],
            weight: 700,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 700 italic
            src: ['./src/assets/fonts/jetbrains-mono-latin-ext-700-italic.woff2'],
            weight: 700,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
        ],
      },
    },
    {
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      provider: fontProviders.local(),
      fallbacks: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      options: {
        // The latin 400 normal face is deliberately first. Astro keeps one set
        // of fallback metrics per family, taken from the first face listed,
        // and Newsreader's subsets measure differently: putting latin-ext 400
        // normal first moves its size-adjust from 105.48% to 112.86%. A
        // reorder emits the same webfont faces, so no build check notices.
        // Keep this order.
        variants: [
          {
            // latin 400 normal
            src: ['./src/assets/fonts/newsreader-latin-400-normal.woff2'],
            weight: 400,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 400 normal
            src: ['./src/assets/fonts/newsreader-latin-ext-400-normal.woff2'],
            weight: 400,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 500 normal
            src: ['./src/assets/fonts/newsreader-latin-500-normal.woff2'],
            weight: 500,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 500 normal
            src: ['./src/assets/fonts/newsreader-latin-ext-500-normal.woff2'],
            weight: 500,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 600 normal
            src: ['./src/assets/fonts/newsreader-latin-600-normal.woff2'],
            weight: 600,
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 600 normal
            src: ['./src/assets/fonts/newsreader-latin-ext-600-normal.woff2'],
            weight: 600,
            style: 'normal',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 400 italic
            src: ['./src/assets/fonts/newsreader-latin-400-italic.woff2'],
            weight: 400,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 400 italic
            src: ['./src/assets/fonts/newsreader-latin-ext-400-italic.woff2'],
            weight: 400,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 500 italic
            src: ['./src/assets/fonts/newsreader-latin-500-italic.woff2'],
            weight: 500,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 500 italic
            src: ['./src/assets/fonts/newsreader-latin-ext-500-italic.woff2'],
            weight: 500,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
          {
            // latin 600 italic
            src: ['./src/assets/fonts/newsreader-latin-600-italic.woff2'],
            weight: 600,
            style: 'italic',
            unicodeRange: LATIN,
          },
          {
            // latin-ext 600 italic
            src: ['./src/assets/fonts/newsreader-latin-ext-600-italic.woff2'],
            weight: 600,
            style: 'italic',
            unicodeRange: LATIN_EXT,
          },
        ],
      },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Vite 8 switched the default CSS minifier to Lightning CSS, which
      // consolidates vendor-prefixed declarations. On the sticky nav it kept
      // only `-webkit-backdrop-filter` and dropped the unprefixed
      // `backdrop-filter`, so Chromium computed `none` and the blur silently
      // stopped working. esbuild was the minifier through Vite 7 and keeps
      // both declarations. esbuild is a direct dependency in package.json
      // because Vite only declares it as an optional peer and Astro stopped
      // depending on it in 7.3.8; without it this setting fails the build.
      cssMinify: 'esbuild',
    },
  },
});
