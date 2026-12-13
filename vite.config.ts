import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // Runes everywhere except in libraries. Can go with Svelte 6.
        runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
      },
      // Every page is prerendered: the same static build serves the website and the Capacitor apps.
      adapter: adapter(),
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
    setupFiles: ['src/test/setup.ts'],
    // Real browser: real SVG, canvas, focus and pointer events.
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      viewport: { width: 412, height: 915 }, // mobile first
    },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,svelte}'],
      exclude: [
        'src/**/*.test.ts',
        'src/test/**',
        'src/lib/components/ui/**',
        'src/app.d.ts',
        'src/routes/**/+layout.ts',
      ], // +layout.ts: page options only
      thresholds: { 100: true },
    },
  },
})
