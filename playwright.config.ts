import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['html'],
    ['json', { outputFile: 'reports/results.json' }]
  ],
  use: {
    screenshot: 'only-on-failure'
  },

  outputDir: 'test-results/',
});
