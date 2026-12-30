# Architecture

The package has three parts:

1. `MountRegistry` holds named renderer adapters, validates selection, and forwards each mount call to the chosen renderer.
2. Framework entry points register renderer functions under stable names. They import no framework runtime, so projects retain control of framework versions, component compilation, and browser setup.
3. The package exports a `playwright-bdd` test instance with a universal `mount` fixture. It routes raw markup through HTML mounting and custom element tags through the configured gallery story map. The BDD and server helpers wrap `playwright-bdd` configuration and provide a standalone Vite server command.

```mermaid
flowchart LR
  BDD["playwright-bdd steps"] --> Fixture["package test.mount"]
  Fixture --> Route{"markup kind"}
  Route -->|"plain HTML"| HTML["HTML adapter"]
  Route -->|"mapped component tag"| Gallery["application component gallery"]
  Gallery --> Framework{"application renderer"}
  Framework --> React["React"]
  Framework --> Vue["Vue"]
  Framework --> Svelte["Svelte"]
  Framework --> Angular["Angular"]
  Framework --> Stencil["Stencil"]
  RegistryUser["custom registry users"] --> Registry["MountRegistry"]
  Registry --> Adapters["registered adapter callbacks"]
```

The package-managed fixture lets steps call `mount('<button-component></button-component>')` or `mount('<button>Save</button>')`. The component tag maps to a gallery story ID, and the HTML goes through the built-in HTML adapter. The package owns the fixture and registry; each application still supplies the Vite gallery that renders its framework components.

Playwright's gallery contract is framework agnostic. React, Vue, Svelte, Angular, and Stencil galleries can expose the same story ID while keeping their own compile and render configuration. The specialized adapter entry points serve projects using the lower-level registry directly; the package fixture routes component tags through the configured gallery.
