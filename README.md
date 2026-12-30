# @wassert/playwright-cucumber-ct

[![Build](https://img.shields.io/github/actions/workflow/status/ouassimbellout1/playwright-cucumber-ct/publish-packages.yml?branch=main&label=Build&logo=github)](https://github.com/ouassimbellout1/playwright-cucumber-ct/actions/workflows/publish-packages.yml)
[![npm version](https://img.shields.io/npm/v/@wassert/playwright-cucumber-ct.svg)](https://www.npmjs.com/package/@wassert/playwright-cucumber-ct)
[![npm downloads](https://img.shields.io/npm/dm/@wassert/playwright-cucumber-ct.svg)](https://www.npmjs.com/package/@wassert/playwright-cucumber-ct)

**Cucumber BDD integration helpers for Playwright Component Testing.**

Configure Gherkin `.feature` files, integrate `playwright-bdd`, and run component tests with the development server used by your project, such as Vite or Webpack.

📦 [npm Package](https://www.npmjs.com/package/@wassert/playwright-cucumber-ct)

---

## Overview

Playwright provides browser automation and a powerful test runner.

Cucumber introduces Behavior-Driven Development (BDD), allowing application behavior to be described using human-readable Gherkin scenarios.

**@wassert/playwright-cucumber-ct** provides utilities for combining Playwright, Cucumber BDD, and a Vite development server in component-focused testing projects.

The package includes:

- A typed wrapper around `playwright-bdd`'s `defineBddConfig`.
- A helper for creating Playwright-compatible `webServer` configurations for any development server.
- A standalone Vite server CLI.
- A package-provided universal `mount` fixture for Cucumber steps.
- A lower-level mount registry with HTML, React, Vue, Svelte, Angular, and Stencil adapter entry points.

The package builds on existing Playwright and `playwright-bdd` functionality rather than replacing them.

---

## ✨ Features

- ✅ **Cucumber BDD Integration:** Configure Gherkin feature files using `playwright-bdd`.
- ✅ **TypeScript Support:** Typed configuration helpers.
- ✅ **Flexible Component Server:** Use the development server configured by your project, including Vite or Webpack.
- ✅ **Playwright WebServer Configuration:** Configure any component server with one helper.
- ✅ **CLI Support:** Start Vite using `playwright-component-vite-server`.
- ✅ **Configurable Server:** Customize the root directory and network host.
- ✅ **CI-Friendly Configuration:** Control whether existing development servers can be reused.
- ✅ **Universal Mounting:** Register multiple renderers and select one explicitly or automatically.
- ✅ **Framework Examples:** React, Vue, Svelte, Angular, and Stencil.

## Universal Mounting

Use the package fixture with the same component markup in each framework:

```ts
import { createBdd, test } from '@wassert/playwright-cucumber-ct';
export { test };

const { Given } = createBdd(test);

Given('the button is mounted', async ({ mount }) => {
  await mount('<button-component></button-component>');
});
```

`test` supplies the same `mount` fixture in every framework example. By default, the package maps `<button-component>` to the `Button/Default` story in the project's component gallery; ordinary markup is sent to the package's HTML renderer. Story IDs can also be mounted directly. `createUniversalTest({ componentStories })` lets a project add or override custom-element aliases.

The lower-level registry is a separate opt-in API at `/mount` for projects that want to register renderer callbacks themselves. Specialized adapter entries are available from `/react`, `/vue`, `/svelte`, `/angular`, and `/stencil`.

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

Each example loads its framework's Button component into a small gallery, then verifies that clicking the button increments its displayed count.

Each example:

1. Loads a page served by Vite.
2. Calls `mount('<button-component></button-component>')` to mount its framework Button story.
3. Clicks the button component.
4. Verifies that its displayed count changes.
5. Calls `mount('<button>Save</button>')` to mount raw HTML.

There is no project-owned Playwright fixture. Each example imports `test` and `createBdd` from this package.

Each application's gallery exposes the `Button/Default` story using its own renderer and build setup. The shared package alias resolves the component markup to that story.

---

## 📦 Installation

Install the package:

```bash
npm install -D @wassert/playwright-cucumber-ct
```

### Peer Dependencies

The package expects:

- `@playwright/test` 1.62 or newer
- `playwright-bdd`
- `vite` (optional; needed only for the included Vite server CLI)

Install them if necessary:

```bash
npm install -D @playwright/test playwright-bdd
# Add vite if you want to use the included Vite server CLI or Vite directly.
```

Ensure the installed dependency versions satisfy the requirements declared by the package.

---

## ⚙️ Configuration

The package provides two main configuration helpers:

- `definePlaywrightCucumberConfig`
- `createWebServerConfig`

These helpers simplify integrating `playwright-bdd` with the component server used by your project.

### Step 1: Configure Playwright

Create or update `playwright.config.ts`:

```ts
import { defineConfig } from '@playwright/test';

import {
  createWebServerConfig,
  definePlaywrightCucumberConfig,
} from '@wassert/playwright-cucumber-ct';

const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/steps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});

export default defineConfig({
  testDir,

  webServer: createWebServerConfig({
    command:
      'playwright-component-vite-server --root . --host 127.0.0.1',

    cwd: process.cwd(),

    stdoutPattern:
      /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,
  }),
});
```

### How It Works

1. `definePlaywrightCucumberConfig` configures the BDD test directory.
2. The helper delegates configuration to `playwright-bdd`.
3. `createWebServerConfig` creates the Playwright web server configuration.
4. Playwright starts the command configured by the consuming project.
5. Cucumber scenarios can be executed through the Playwright testing workflow.

### Configuration Paths

Adjust these values to match your project:

```ts
features: 'tests/features/**/*.feature'
```

```ts
steps: 'tests/steps/**/*.ts'
```

```ts
outputDir: 'node_modules/.cache/playwright-bdd'
```

The `stdoutPattern` regular expression must match the URL printed by your component server. For servers that do not print a URL, configure Playwright's `webServer` directly with `url` instead of using this helper.

---

## 🥒 Writing Tests with Gherkin

Cucumber makes it possible to describe expected behavior using Given, When, and Then.

### Example: Button Component

Create a feature file:

`tests/features/button.feature`

```gherkin
Feature: Button component

  Scenario: Clicking the button increments the count
    Given the button is mounted
    When I click the button
    Then the count is 5
```

### Step Definitions

Step definitions connect Gherkin scenarios to Playwright operations.

The included examples use a Vite-served component gallery. The package test fixture hides the framework-specific gallery plumbing from step definitions.

The example mounts the framework Button component, clicks it, and checks the resulting count.

A component step calls the package-provided universal mount fixture:

```ts
Given('the button is mounted', async ({ mount }) => {
  await mount('<button-component></button-component>');
});
```

The package maps this component tag to the `Button/Default` story. Each application's gallery resolves that ID to its local component implementation. Projects can add or override aliases through `componentStories`.

These Playwright operations must be wrapped in the appropriate `playwright-bdd` step definitions.

Refer to the framework examples for complete implementations.

The same fixture handles raw HTML:

```ts
Given('I mount markup as HTML', async ({ mount }) => {
  await mount('<button>Save</button>');
});
```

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
} from '@wassert/playwright-cucumber-ct';
```

**Example**

```ts
const testDir = definePlaywrightCucumberConfig({
  features: 'tests/features/**/*.feature',
  steps: 'tests/steps/**/*.ts',
  outputDir: 'node_modules/.cache/playwright-bdd',
});
```

**Returns**

The generated test directory produced by `playwright-bdd`.

---

### `createWebServerConfig(options)`

Creates a Playwright-compatible `webServer` configuration for the command that starts your component server. The command can launch Vite, Webpack, or another development server.

**Import**

```ts
import {
  createWebServerConfig,
} from '@wassert/playwright-cucumber-ct';
```

**Options**

| Option | Description |
|--------|-------------|
| `command` | Command used to start the component server |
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
const webServer = createWebServerConfig({
  command:
    'playwright-component-vite-server --root . --host 127.0.0.1',

  cwd: __dirname,

  stdoutPattern:
    /http:\/\/(?<component_test_host>[^:/\s]+):(?<component_test_port>\d+)\//,

  reuseExistingServer: !process.env.CI,
});
```

Existing projects can keep importing `createViteWebServerConfig`; it remains available as a deprecated alias.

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

To run a repository example, first build the local package, then install and run that example from its directory. For example:

```bash
npm install
npm run build
cd examples/react
npm ci --install-links --ignore-scripts
npx playwright install chrome
npm run test:ct
```

Use `vue`, `svelte`, `angular`, or `stencil` in place of `react` to run another example. The Stencil example builds its custom elements as part of `test:ct`.

## GitHub Actions

The `publish-packages.yml` workflow calls the reusable `validate.yml` workflow. Validation builds and typechecks the package, checks the npm tarball includes the universal fixture, then typechecks and runs the Cucumber component scenarios for React, Vue, Svelte, Angular, and Stencil in a matrix. A push to `main` publishes after validation succeeds. A manual run can publish from `main` when its `publish` input is enabled.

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
  Then the count is 5
```

The implementation remains in TypeScript using Playwright.

This separation can help teams organize their tests around readable behavioral scenarios.

---

## 🔍 Relationship with playwright-bdd

This package does not replace `playwright-bdd`.

It adds a package-managed mount fixture, an optional lower-level adapter registry, and BDD and Vite configuration helpers.

| Tool | Responsibility |
|------|----------------|
| Playwright | Browser automation and test execution |
| playwright-bdd | Gherkin integration with the Playwright test runner |
| Vite | Development server |
| @wassert/playwright-cucumber-ct | Story-gallery mount fixture, optional adapter registry, BDD configuration, and Vite server helper |

Use this package when you want these configuration helpers in a component-focused testing project.

---

## 🛠️ Troubleshooting

### Feature Files Are Not Discovered

Verify the configured feature file pattern:

```ts
features: 'tests/features/**/*.feature'
```

Make sure the files exist in the specified directory.

### Step Definitions Are Not Found

Check the step definition pattern:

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

[@wassert/playwright-cucumber-ct](https://www.npmjs.com/package/@wassert/playwright-cucumber-ct)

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
