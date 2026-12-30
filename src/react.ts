import type { MountAdapter, MountRegistry } from './mount.js';

/** Register a React component renderer or gallery mount function. */
export function registerReactAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void {
  registry.registerMountAdapter({ name: 'react', mount } satisfies MountAdapter<Args, Result>);
}
