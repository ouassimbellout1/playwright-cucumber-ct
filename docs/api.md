# Mount API

## Package-managed Cucumber fixture

```ts
import { createBdd, test } from '@wassert/playwright-cucumber-ct';
export { test };

const { Given } = createBdd(test);
Given('the button is mounted', async ({ mount }) => {
  await mount('<button-component></button-component>');
});
```

The exported `test` already includes the package-managed `mount` fixture. By default, `<button-component>` maps to the `Button/Default` story in the project's gallery. Other non-markup strings are treated as story IDs, and unmapped HTML markup is inserted into the gallery root by the HTML renderer. There is no project fixture file to create.

Call `createUniversalTest({ galleryPath, rootSelector, componentStories })` to create a configured test instance. `componentStories` adds or overrides custom element tag aliases, for example `{ 'date-picker': 'Forms/DatePicker' }`.

## Registry

```ts
createMountRegistry(config?: MountConfig): MountRegistry
configureMount(registry: MountRegistry, config?: MountConfig): void
registerMountAdapter(registry: MountRegistry, adapter: MountAdapter): void
getActiveMountAdapter(registry: MountRegistry): MountAdapter
```

A `MountAdapter` has a unique `name` and a `mount(...args)` function. The registry erases adapter-specific argument and result types at dispatch time, then forwards the full argument list and result unchanged.

`MountConfig.framework` accepts `auto` or a registered adapter name. `auto` uses the built-in HTML adapter when no custom adapters are registered, or resolves to the only registered adapter. With multiple adapters, it throws a descriptive error. A named selection fails if that adapter has not been registered. Adapter names must be unique; `auto` is reserved.

```ts
import { createMountRegistry } from '@wassert/playwright-cucumber-ct/mount';
import { registerReactAdapter } from '@wassert/playwright-cucumber-ct/react';
import { registerVueAdapter } from '@wassert/playwright-cucumber-ct/vue';

const mounts = createMountRegistry();
registerReactAdapter(mounts, reactMount);
registerVueAdapter(mounts, vueMount);
mounts.configure({ framework: 'vue' });
const component = await mounts.mount(locatorOrPage, 'Button/Default');
```

The framework callbacks are the renderer boundary. They can be native Playwright CT fixture functions or project-specific gallery functions. The core includes an HTML fallback that replaces `#root` contents with supplied markup. The HTML entry can register a renderer with a different root selector or a custom callback. This package does not compile framework components or select a bundler; the project supplies and configures those pieces.

## Framework entries

Each entry exports one registration helper:

| Entry | Helper | Registered name |
| --- | --- | --- |
| `/html` | `registerHtmlAdapter` | `html` (built-in Playwright `Page` HTML renderer, or custom callback) |
| `/react` | `registerReactAdapter` | `react` |
| `/vue` | `registerVueAdapter` | `vue` |
| `/svelte` | `registerSvelteAdapter` | `svelte` |
| `/angular` | `registerAngularAdapter` | `angular` |
| `/stencil` | `registerStencilAdapter` | `stencil` |

The root package and `/mount` entry also export the lower-level registry types and functions. The root and `/test` entry export `test`, `createUniversalTest`, `createBdd`, and `UniversalMountOptions`.
