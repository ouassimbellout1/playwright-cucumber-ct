# @wassims/playwright-cucumber-ct

Helpers for Playwright component testing with Cucumber feature files and a Vite server.

The package provides:

- a typed wrapper around `playwright-bdd`'s `defineBddConfig`;
- a helper that creates a Playwright `webServer` configuration for a Vite server;
- the `playwright-component-vite-server` CLI for starting a standalone Vite server.

## Installation

```bash
npm install -D @wassims/playwright-cucumber-ct
```

The package expects these peer dependencies:

- `playwright-bdd`
- `vite`

Install Playwright separately if it is not already available:

```bash
npm install -D @playwright/test
```

## Usage

```ts
import { defineConfig } from '@playwright/test';
import {
  createViteWebServerConfig,
  definePlaywrightCucumberConfig,
} from '@wassims/playwright-cucumber-ct';

const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/steps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});

export default defineConfig({
  testDir,
  webServer: createViteWebServerConfig({
    command: 'playwright-component-vite-server --root . --host 127.0.0.1',
    cwd: __dirname,
    stdoutPattern: /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,
  }),
});
```

The package provides the `playwright-component-vite-server` command used to
start a standalone Vite server. `--root` is resolved relative to `cwd`; use
`--allowed-host` when a remote browser needs to reach the server through a
tunnel. Adjust `features` and `steps` to match the project's test layout.
`stdoutPattern` must match the URL printed by the server.

CLI options:

- `--root`: Vite root directory, resolved from the command's working directory (default: `.`);
- `--host`: network interface Vite binds to (default: `127.0.0.1`);
- `--allowed-host`: optional host name accepted by Vite, for example when using a tunnel.

## Examples

The examples in [`examples/`](./examples/) cover React, Vue, Svelte, Angular, and Stencil. Each Cucumber step inserts `<button></button>` into the Vite page's `#root` element, clicks it, and checks that it is visible. The package provides the BDD and Vite server configuration.

## API

### `definePlaywrightCucumberConfig(config)`

Calls `playwright-bdd`'s `defineBddConfig` and returns the generated test directory.

### `createViteWebServerConfig(options)`

Creates a Playwright-compatible Vite `webServer` configuration.

Options:

- `command`: command that starts the Vite server;
- `cwd`: working directory used by Playwright;
- `stdoutPattern`: regular expression that identifies the server URL;
- `reuseExistingServer`: optional override for the default `!process.env.CI`.

## Release 0.1.4

Adds the `playwright-component-vite-server` CLI for starting the Vite server
used by component tests.
