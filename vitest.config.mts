import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      enabled: true,
      include: ['src/**'],
      exclude: ['src/bin.ts'],
      // lines: 99,
      // functions: 99,
      // branches: 99,
      // statements: 99,
      reporter: ['html', 'lcovonly', 'text-summary'],
    },
    maxConcurrency: 1,
    fileParallelism: false,
    sequence: {
      concurrent: false,
    },
    logHeapUsage: true,
    environment: 'node',
    globals: true,
    watch: false,
  },
});
