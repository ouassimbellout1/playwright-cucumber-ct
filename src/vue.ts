import type { MountAdapter, MountRegistry } from './mount.js';

/** Register a Vue component renderer or gallery mount function. */
export function registerVueAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void {
  registry.registerMountAdapter({ name: 'vue', mount } satisfies MountAdapter<Args, Result>);
}
