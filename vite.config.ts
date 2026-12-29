import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    // Web tests live in tests/ only. mobile/tests/ is the mobile app's Jest
    // suite and runs from mobile/ with its own tooling.
    include: ['tests/**/*.test.{ts,tsx}'],
  },
})
