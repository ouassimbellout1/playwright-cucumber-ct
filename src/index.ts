import { defineBddConfig } from 'playwright-bdd';

export * from './mount.js';
export { createBdd, createUniversalTest, test } from './test.js';
export type { UniversalMountOptions } from './test.js';

export type PlaywrightCucumberConfig = Parameters<typeof defineBddConfig>[0];

export interface ViteWebServerConfig {
  command: string;
  cwd: string;
  reuseExistingServer: boolean;
  wait: {
    stdout: RegExp;
  };
}

export interface ViteWebServerOptions {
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

export function createViteWebServerConfig({
  command,
  cwd,
  stdoutPattern,
  reuseExistingServer = !process.env.CI,
}: ViteWebServerOptions): ViteWebServerConfig {
  return {
    command,
    cwd,
    reuseExistingServer,
    wait: {
      stdout: stdoutPattern,
    },
  };
}
