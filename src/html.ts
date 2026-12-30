import type { MountAdapter, MountRegistry } from './mount.js';
import type { Locator, Page } from '@playwright/test';

/** Register the built-in renderer for raw HTML fixtures. */
export function registerHtmlAdapter(
  registry: MountRegistry,
  options?: { rootSelector?: string },
): void;
/** Register a custom HTML renderer. */
export function registerHtmlAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mount: (...args: Args) => Result,
): void;
export function registerHtmlAdapter<Args extends unknown[], Result>(
  registry: MountRegistry,
  mountOrOptions: ((...args: Args) => Result) | { rootSelector?: string } = {},
): void {
  if (typeof mountOrOptions === 'function') {
    registry.registerMountAdapter({ name: 'html', mount: mountOrOptions } satisfies MountAdapter<Args, Result>);
    return;
  }

  const rootSelector = mountOrOptions.rootSelector ?? '#root';
  const mount = async (page: Page, html: string): Promise<Locator> => {
    const root = page.locator(rootSelector);
    await root.evaluate((element, markup) => {
      element.innerHTML = markup;
    }, html);
    return root;
  };
  registry.registerMountAdapter({ name: 'html', mount });
}
