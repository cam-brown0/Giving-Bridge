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
  },
})