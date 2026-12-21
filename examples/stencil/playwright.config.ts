import { defineConfig } from '@playwright/test';
import {
  createViteWebServerConfig,
  definePlaywrightCucumberConfig,
} from '@wassimsfrom/playwright-cucumber-ct';

const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/steps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});

export default defineConfig({
  testDir,
  use: {
    baseURL: 'http://127.0.0.1:5173/component-gallery.html',
    channel: 'chrome',
  },
  webServer: createViteWebServerConfig({
    command: 'playwright-component-vite-server --root . --host 127.0.0.1',
    cwd: process.cwd(),
    stdoutPattern: /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,
  }),
});
