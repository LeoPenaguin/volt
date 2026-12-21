// End-to-end tests against the dev server, on a port of its own so it does not clash with `pnpm dev`.
import { defineConfig, devices } from '@playwright/test'

const PORT = 5183

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  // Each page loads some 200 modules from the dev server: with more browsers at once, pages time out before they start.
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  // Reduced motion: scroll animations jump to their end state, hence deterministic.
  use: { baseURL: `http://localhost:${String(PORT)}`, trace: 'retain-on-failure', reducedMotion: 'reduce' },
  // Phones only, the app being made for them. Both in CI; on the developer's machine, the iPhone alone (WebKit, as on
  // every iPhone: where most surprises come from), for speed. `CI=1 pnpm test:e2e` runs both.
  projects: [
    { name: 'mobile', use: devices['Pixel 7'] },
    { name: 'mobile-ios', use: devices['iPhone 17'] },
  ].filter(({ name }) => Boolean(process.env.CI) || name === 'mobile-ios'),
  webServer: {
    // --bypass-lock: runs next to the developer's own `pnpm dev` (Vite 8 allows one dev server per project).
    command: `pnpm exec vite dev --port ${String(PORT)} --strictPort --bypass-lock`,
    url: `http://localhost:${String(PORT)}`,
    reuseExistingServer: !process.env.CI,
  },
})
