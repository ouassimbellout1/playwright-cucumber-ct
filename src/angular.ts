import type { MountAdapter, MountRegistry } from './mount.js';

/** Register an Angular component renderer or gallery mount function. */
export function registerAngularAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void {
  registry.registerMountAdapter({ name: 'angular', mount } satisfies MountAdapter<Args, Result>);
}
