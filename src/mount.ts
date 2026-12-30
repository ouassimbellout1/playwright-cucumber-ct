import type { Locator, Page } from '@playwright/test';

export type MountAdapter<Args extends unknown[] = unknown[], Result = unknown> = {
  name: string;
  mount: (...args: Args) => Result;
};

export interface MountConfig {
  /** Select a registered renderer. `auto` uses HTML if none were registered. */
  framework?: string;
}

export type AnyMountAdapter = MountAdapter<any[], unknown>;

const builtInHtmlAdapter: MountAdapter<[Page, string], Promise<Locator>> = {
  name: 'html',
  async mount(page, html) {
    const root = page.locator('#root');
    await root.evaluate((element, markup) => {
      element.innerHTML = markup;
    }, html);
    return root;
  },
};

/**
 * Holds framework renderers and dispatches every mount call to the selected
 * adapter. The registry does not import framework runtimes or Playwright.
 */
export class MountRegistry {
  private readonly adapters = new Map<string, AnyMountAdapter>();
  private framework: string;

  constructor(config: MountConfig = {}) {
    this.framework = config.framework ?? 'auto';
    this.validateFramework(this.framework);
  }

  configure(config: MountConfig): void {
    const framework = config.framework ?? 'auto';
    this.validateFramework(framework);
    this.framework = framework;
  }

  registerMountAdapter<Args extends unknown[], Result>(
    adapter: MountAdapter<Args, Result>,
  ): void {
    if (!adapter || typeof adapter.mount !== 'function') {
      throw new TypeError('A mount adapter must provide a mount function.');
    }

    const name = adapter.name;
    if (typeof name !== 'string' || name.trim() !== name || name.length === 0) {
      throw new TypeError('A mount adapter name must be a non-empty trimmed string.');
    }
    if (name === 'auto') {
      throw new Error('The "auto" framework name is reserved.');
    }
    if (this.adapters.has(name)) {
      throw new Error(`A mount adapter named "${name}" is already registered.`);
    }

    this.adapters.set(name, adapter as AnyMountAdapter);
  }

  getActiveMountAdapter(): AnyMountAdapter {
    if (this.framework !== 'auto') {
      const adapter = this.adapters.get(this.framework);
      if (!adapter && this.framework === 'html') {
        return builtInHtmlAdapter;
      }
      if (!adapter) {
        const available = [...this.adapters.keys()];
        throw new Error(
          `Mount adapter "${this.framework}" is not registered.` +
            (available.length ? ` Available adapters: ${available.join(', ')}.` : ''),
        );
      }
      return adapter;
    }

    const registered = [...this.adapters.values()];
    if (registered.length === 0) {
      return builtInHtmlAdapter;
    }
    if (registered.length > 1) {
      throw new Error(
        `More than one mount adapter is registered (${registered.map(({ name }) => name).join(', ')}). ` +
          'Select one with configure({ framework }).',
      );
    }
    return registered[0]!;
  }

  mount<Result = unknown>(...args: unknown[]): Result {
    return this.getActiveMountAdapter().mount(...args) as Result;
  }

  private validateFramework(framework: string): void {
    if (typeof framework !== 'string' || framework.trim() !== framework || framework.length === 0) {
      throw new TypeError('The framework must be a non-empty trimmed string.');
    }
  }
}

export function createMountRegistry(config?: MountConfig): MountRegistry {
  return new MountRegistry(config);
}

export function configureMount(registry: MountRegistry, config: MountConfig = {}): void {
  registry.configure(config);
}

export function registerMountAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  adapter: MountAdapter<Args, Result>,
): void {
  registry.registerMountAdapter(adapter);
}

export function getActiveMountAdapter(registry: MountRegistry): AnyMountAdapter {
  return registry.getActiveMountAdapter();
}
