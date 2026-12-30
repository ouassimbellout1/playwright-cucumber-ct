# Architecture

The package exposes three distinct paths:

1. The default Cucumber path exports `test` and `createBdd`. Its `mount` fixture sends story IDs to an application-owned gallery and plain markup to the HTML renderer.
2. The lower-level `MountRegistry` is an opt-in API. Framework adapter entries register callbacks with this registry; the package fixture does not select those framework adapters directly.
3. The included Vite server CLI is an optional way to start a test server. Projects can instead configure their own component server command, such as Vite or Webpack. BDD configuration and server startup are separate from component rendering.

```mermaid
flowchart LR
  Project["test project"] --> Steps["playwright-bdd steps"]
  Steps --> Fixture["package test.mount"]
  Fixture --> Route{"mount input"}
  Route -->|"ordinary HTML markup"| HTML["HTML renderer"]
  Route -->|"story ID or mapped component tag"| Gallery["application component gallery"]
  Alias["button-component → Button/Default"] -. default alias .-> Gallery
  Gallery --> Framework{"framework renderer"}
  Framework --> React["React"]
  Framework --> Vue["Vue"]
  Framework --> Svelte["Svelte"]
  Framework --> Angular["Angular"]
  Framework --> Stencil["Stencil"]
  Project --> Config["BDD configuration helpers"]
  Project -. optional .-> Server["Configured component server"]
  Server --> Gallery
  RegistryUser["custom registry users"] --> Registry["MountRegistry API"]
  Registry --> Adapters["registered callbacks"]
```

The package-managed fixture lets steps call `mount('<button-component></button-component>')` or `mount('<button>Save</button>')`. The default component tag maps to `Button/Default` in the application's gallery. Other story IDs can be passed directly, and projects can add aliases with `componentStories`. Raw markup goes to the HTML renderer. The registry and its framework adapter callbacks are available separately for custom integrations.

Playwright's gallery contract is framework agnostic: each framework can expose the same story ID while keeping its own compile and render setup. This follows Playwright's documented component-testing model, where the project serves a story gallery and `mount` resolves stories through it. The package does not claim that its lower-level React, Vue, Svelte, Angular, and Stencil callbacks are automatically selected by the default fixture.
