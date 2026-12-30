import { defineBddConfig } from 'playwright-bdd';

export * from './mount.js';
export { createBdd, createUniversalTest, test } from './test.js';
export type { UniversalMountOptions } from './test.js';

export type PlaywrightCucumberConfig = Parameters<typeof defineBddConfig>[0];

export interface WebServerConfig {
  command: string;
  cwd: string;
  reuseExistingServer: boolean;
  wait: {
    stdout: RegExp;
  };
}

export interface WebServerOptions {
  command: string;
  cwd: string;
  stdoutPattern: RegExp;
  reuseExistingServer?: boolean;
}

export function definePlaywrightCucumberConfig(
  config: PlaywrightCucumberConfig,
): string {
  return defineBddConfig(config);
}

export function createWebServerConfig({
  command,
  cwd,
  stdoutPattern,
  reuseExistingServer = !process.env.CI,
}: WebServerOptions): WebServerConfig {
  return {
    command,
    cwd,
    reuseExistingServer,
    wait: {
      stdout: stdoutPattern,
    },
  };
}

/** @deprecated Use createWebServerConfig for Vite, Webpack, or another server. */
export type ViteWebServerConfig = WebServerConfig;

/** @deprecated Use createWebServerConfig for Vite, Webpack, or another server. */
export type ViteWebServerOptions = WebServerOptions;

/** @deprecated Use createWebServerConfig for Vite, Webpack, or another server. */
export const createViteWebServerConfig = createWebServerConfig;
