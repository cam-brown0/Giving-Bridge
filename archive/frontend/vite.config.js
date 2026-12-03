import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vitest runs our React components in a browser-like DOM without needing
  // the unfinished API server or an actual Chrome/Firefox installation.
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'http://localhost/' },
    },
    setupFiles: ['./src/tests/setup.js'],
    // Keep each test file's fake API / token mocks independent.
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      // Report across ALL maintained React/JS source modules, including
      // unimported pages. Exclude tests themselves to avoid inflated numbers.
      provider: 'v8',
      all: true,
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/tests/**', '**/*.test.{js,jsx}', '**/*.spec.{js,jsx}'],
      reporter: ['text', 'json', 'json-summary', 'lcov'],
      reportsDirectory: './test-results/coverage',
    },
  },
})