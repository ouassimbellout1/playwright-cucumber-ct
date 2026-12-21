# @wassimsfrom/playwright-cucumber-ct

[![Build](https://img.shields.io/github/actions/workflow/status/ouassimbellout1/playwright-cucumber-ct/publish-packages.yml?branch=main&label=Build&logo=github)](https://github.com/ouassimbellout1/playwright-cucumber-ct/actions/workflows/publish-packages.yml)
[![npm version](https://img.shields.io/npm/v/@wassimsfrom/playwright-cucumber-ct.svg)](https://www.npmjs.com/package/@wassimsfrom/playwright-cucumber-ct)
[![npm downloads](https://img.shields.io/npm/dm/@wassimsfrom/playwright-cucumber-ct.svg)](https://www.npmjs.com/package/@wassimsfrom/playwright-cucumber-ct)

**Cucumber BDD integration helpers for Playwright Component Testing with Vite.**

Configure Gherkin `.feature` files, integrate `playwright-bdd`, and launch a standalone Vite development server for testing UI components.

📦 [npm Package](https://www.npmjs.com/package/@wassimsfrom/playwright-cucumber-ct)

---

## Overview

Playwright provides browser automation and a powerful test runner.

Cucumber introduces Behavior-Driven Development (BDD), allowing application behavior to be described using human-readable Gherkin scenarios.

**@wassimsfrom/playwright-cucumber-ct** provides utilities for combining Playwright, Cucumber BDD, and a Vite development server in component-focused testing projects.

The package includes:

- A typed wrapper around `playwright-bdd`'s `defineBddConfig`.
- A helper for creating Playwright-compatible Vite `webServer` configurations.
- A standalone Vite server CLI.
- Configuration utilities for BDD-based component testing workflows.

The package builds on existing Playwright and `playwright-bdd` functionality rather than replacing them.

---

## ✨ Features

- ✅ **Cucumber BDD Integration:** Configure Gherkin feature files using `playwright-bdd`.
- ✅ **TypeScript Support:** Typed configuration helpers.
- ✅ **Vite Integration:** Launch a standalone Vite development server.
- ✅ **Playwright WebServer Configuration:** Simplify Vite server configuration.
- ✅ **CLI Support:** Start Vite using `playwright-component-vite-server`.
- ✅ **Configurable Server:** Customize the root directory and network host.
- ✅ **CI-Friendly Configuration:** Control whether existing development servers can be reused.
- ✅ **Framework Examples:** React, Vue, Svelte, Angular, and Stencil.

---

## 🧩 Framework Examples

The repository includes examples covering several UI frameworks.

| Framework | Example |
|-----------|---------|
| React | `examples/react/` |
| Vue | `examples/vue/` |
| Svelte | `examples/svelte/` |
| Angular | `examples/angular/` |
| Stencil | `examples/stencil/` |

The examples demonstrate basic browser-based UI interaction using Playwright, Cucumber BDD, and Vite.

Each example:

1. Loads a page served by Vite.
2. Inserts a button into the page's `#root` element.
3. Clicks the button.
4. Verifies that the button remains visible.

> **Note:** These examples demonstrate DOM interaction. They do not imply that the package provides native component mounting adapters for each framework.

---

## 📦 Installation

Install the package:

```bash
npm install -D @wassimsfrom/playwright-cucumber-ct
```

### Peer Dependencies

The package expects:

- `playwright-bdd`
- `vite`

Install them if necessary:

```bash
npm install -D playwright-bdd vite
```

Playwright must also be installed separately if it is not already available:

```bash
npm install -D @playwright/test
```

Ensure the installed dependency versions satisfy the requirements declared by the package.

---

## ⚙️ Configuration

The package provides two main configuration helpers:

- `definePlaywrightCucumberConfig`
- `createViteWebServerConfig`

These helpers simplify integrating `playwright-bdd` with a standalone Vite server.

### Step 1: Configure Playwright

Create or update `playwright.config.ts`:

```ts
import { defineConfig } from '@playwright/test';

import {
  createViteWebServerConfig,
  definePlaywrightCucumberConfig,
} from '@wassimsfrom/playwright-cucumber-ct';

const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/***ps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});

export default defineConfig({
  testDir,

  webServer: createViteWebServerConfig({
    command:
      'playwright-component-vite-server --root . --host 127.0.0.1',

    cwd: __dirname,

    stdoutPattern:
      /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,
  }),
});
```

### How It Works

1. `definePlaywrightCucumberConfig` configures the BDD test directory.
2. The helper delegates configuration to `playwright-bdd`.
3. `createViteWebServerConfig` creates the Playwright web server configuration.
4. Playwright starts the standalone Vite server.
5. Cucumber scenarios can be executed through the Playwright testing workflow.

### Configuration Paths

Adjust these values to match your project:

```ts
features: 'tests/features/**/*.feature'
```

```ts
steps***tests/steps/**/*.ts'
```

```ts
outputDir: 'node_modules/.cache/playwright-bdd'
```

The `stdoutPattern` regular expression must match the URL printed by the Vite server.

---

## 🥒 Writing Tests with Gherkin

Cucumber makes it possible to describe expected behavior using Given, When, and Then.

### Example: Button Component

Create a feature file:

`tests/features/button.feature`

```gherkin
Feature: Button Component

  Scenario: Button remains visible after clicking
    Given the button is mounted
    When I click the button
    Then the button should remain visible
```

### Step Definitions

Step definitions connect Gherkin scenarios to Playwright operations.

The included examples use a Vite-served page containing a `#root` element.

The test inserts an HTML button, clicks it, and verifies its visibility.

A simplified illustration of the browser interactions is:

```ts
await page.locator('#root').evaluate((root) => {
  root.innerHTML = '<button>Click me</button>';
});

await page.getByRole('button').click();

await expect(
  page.getByRole('button')
).toBeVisible();
```

These Playwright operations must be wrapped in the appropriate `playwright-bdd` step definitions.

Refer to the framework examples for complete implementations.

---

## 🚀 Standalone Vite Server

The package includes the following CLI command:

```bash
playwright-component-vite-server
```

This command starts a standalone Vite development server.

### Start the Server

```bash
playwright-component-vite-server --root . --host 127.0.0.1
```

### CLI Options

| Option | Description | Default |
|--------|-------------|---------|
| `--root` | Vite root directory | `.` |
| `--host` | Network interface used by Vite | `127.0.0.1` |
| `--allowed-host` | Additional hostname accepted by Vite | Optional |

### Root Directory

The `--root` path is resolved relative to the command's working directory.

Example:

```bash
playwright-component-vite-server --root .
```

### Network Host

Specify the network interface:

```bash
playwright-component-vite-server --host 127.0.0.1
```

### Allowed Hosts

For environments using remote browsers or network tunnels, you can specify an allowed hostname:

```bash
playwright-component-vite-server --allowed-host example.test
```

Only allow hostnames that you trust and control.

---

## 🔧 API Reference

### `definePlaywrightCucumberConfig(config)`

A typed wrapper around `playwright-bdd`'s `defineBddConfig`.

It configures BDD feature files, step definitions, and the generated test directory.

**Import**

```ts
import {
  definePlaywrightCucumberConfig,
} from '@wassimsfrom/playwright-cucumber-ct';
```

**Example**

```ts
const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/***ps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});
```

**Returns**

The generated test directory produced by `playwright-bdd`.

---

### `createViteWebServerConfig(options)`

Creates a Playwright-compatible `webServer` configuration for a Vite server.

**Import**

```ts
import {
  createViteWebServerConfig,
} from '@wassimsfrom/playwright-cucumber-ct';
```

**Options**

| Option | Description |
|--------|-------------|
| `command` | Command used to start the Vite server |
| `cwd` | Working directory used by Playwright |
| `stdoutPattern` | Regular expression used to identify the server URL |
| `reuseExistingServer` | Optional override for server reuse |

By default, `reuseExistingServer` uses:

```ts
!process.env.CI
```

This allows reuse of an existing server outside CI environments.

**Example**

```ts
const webServer = createViteWebServerConfig({
  command:
    'playwright-component-vite-server --root . --host 127.0.0.1',

  cwd: __dirname,

  stdoutPattern:
    /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,

  reuseExistingServer: !process.env.CI,
});
```

---

## 🧪 Running Tests

Install the project dependencies first.

Generate the Playwright tests from the Cucumber features:

```bash
npx bddgen
```

Run the generated tests:

```bash
npx playwright test
```

To run tests using Playwright's interactive UI:

```bash
npx playwright test --ui
```

Make sure the browser dependencies are installed and the project configuration is valid.

The exact commands required by the included framework examples may vary.

---

## 🎯 Why Use This Package?

The package is designed for developers and QA engineers who want to combine:

- Playwright browser automation.
- Cucumber BDD scenarios.
- Vite-based development environments.
- Component-focused UI testing workflows.

### Without BDD

Tests typically describe browser interactions directly in JavaScript or TypeScript.

### With BDD

Expected behavior can be described using Gherkin:

```gherkin
Scenario: Button interaction
  Given the button is mounted
  When I click the button
  Then the button should remain visible
```

The implementation remains in TypeScript using Playwright.

This separation can help teams organize their tests around readable behavioral scenarios.

---

## 🔍 Relationship with playwright-bdd

This package does not replace `playwright-bdd`.

Instead, it provides additional configuration utilities.

| Tool | Responsibility |
|------|----------------|
| Playwright | Browser automation and test execution |
| playwright-bdd | Gherkin integration with the Playwright test runner |
| Vite | Development server |
| @wassimsfrom/playwright-cucumber-ct | BDD configuration wrapper and Vite server integration |

Use this package when you want these configuration helpers in a component-focused testing project.

---

## 🛠️ Troubleshooting

### Feature Files Are Not Discovered

Verify the configured feature file pattern:

```ts
features: 'tests/features/**/*.feature'
```

Make sure***e files exist in***e specified directory***### Step Definitions Are Not Fou***
Check the step definition patte***

```ts
steps: 'tests/steps/**/*.ts'
```

Ensure that your implemented steps match the Gherkin scenarios.

### Vite Server Does Not Start

Check:

- The Vite installation.
- The CLI command.
- The working directory.
- The configured root directory.
- The server host.

### Server URL Is Not Detected

Verify that `stdoutPattern` matches the URL printed by the server.

### Remote Browser Cannot Reach Vite

Check the network interface and allowed host settings.

Use `--allowed-host` only for hostnames that you trust.

### Existing Server Conflicts

Review the `reuseExistingServer` setting.

For example:

```ts
reuseExistingServer: !process.env.CI
```

---

## 💻 Examples

Explore the framework examples supplied with the repository:

- `examples/react/`
- `examples/vue/`
- `examples/svelte/`
- `examples/angular/`
- `examples/stencil/`

Each example demonstrates a basic Gherkin-driven UI interaction using a Vite-served page.

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a branch.
3. Implement your changes.
4. Run the relevant tests.
5. Open a pullplease include:

- Node.js version.
- Playwright version.
- playwright-bdd version.
- Vite version.
- Framework and version.
- Steps to reproduce the issue.
- Relevant error messages.

---

## 📄 License

Refer to the repository's `LICENSE` file for licensing information.

---

## 🔗 npm Package

[@wassimsfrom/playwright-cucumber-ct](https://www.npmjs.com/package/@wassimsfrom/playwright-cucumber-ct)

---

## ⭐ Support the Project

If you find this package useful:

- ⭐ Star its GitHub repository.
- 📦 Try it in your Playwright projects.
- 🐛 Report issues.
- 🤝 Contribute improvements.
- 📢 Share it with other developers and QA engineers.

Feedback and contributions help improve the project.

---

**Built for developers and QA engineers exploring Cucumber BDD with Playwright and Vite.**