import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5175,
  },
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['html', 'text', 'json-summary'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{js,jsx,ts,tsx}'],
      exclude: [
        'src/main.jsx',
        'tests/**',
        '**/*.d.ts',
        '**/types.ts'
      ],
      thresholds: {
        lines: 1,
        functions: 1,
        branches: 1,
        statements: 1
      },
      all: true
    },
    reporters: ['verbose', 'junit'],
    outputFile: 'junit.xml'
  },
})