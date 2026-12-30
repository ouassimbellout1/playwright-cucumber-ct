import type { MountAdapter, MountRegistry } from './mount.js';

/** Register a Stencil component renderer or gallery mount function. */
export function registerStencilAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void {
  registry.registerMountAdapter({ name: 'stencil', mount } satisfies MountAdapter<Args, Result>);
}
