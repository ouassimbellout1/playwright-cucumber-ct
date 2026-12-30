import type { MountAdapter, MountRegistry } from './mount.js';

/** Register a Svelte component renderer or gallery mount function. */
export function registerSvelteAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void {
  registry.registerMountAdapter({ name: 'svelte', mount } satisfies MountAdapter<Args, Result>);
}
