import type { Locator, Page, PlaywrightTestArgs } from '@playwright/test';
import { test as bddTest } from 'playwright-bdd';
import { createMountRegistry, registerMountAdapter } from './mount.js';

type NativeMount = PlaywrightTestArgs['mount'];
type MountResult = Awaited<ReturnType<NativeMount>>;
type MountProps = Record<string, unknown>;

export interface UniversalMountOptions {
  /** Gallery page loaded before a framework story or HTML fragment is mounted. */
  galleryPath?: string;
  /** Root locator shared by the gallery and raw HTML adapter. */
  rootSelector?: string;
  /** Map a custom element tag to its framework gallery story ID. */
  componentStories?: Record<string, string>;
}

interface GalleryWindow {
  mount: (params: { story: string; props?: MountProps }) => Promise<void>;
  unmount: () => Promise<void>;
}

const defaultComponentStories = {
  'button-component': 'Button/Default',
};

/**
 * Extend playwright-bdd's test with one universal mount fixture. Framework
 * stories are mounted through the project's gallery; ordinary markup uses the
 * package's HTML adapter. Custom-element aliases can be configured by users.
 */
export function createUniversalTest(options: UniversalMountOptions = {}) {
  const galleryPath = options.galleryPath ?? '/component-gallery.html';
  const rootSelector = options.rootSelector ?? '#root';
  const componentStories = { ...defaultComponentStories, ...options.componentStories };
  const htmlMounts = createMountRegistry({ framework: 'html' });
  const galleryMounts = createMountRegistry({ framework: 'gallery' });

  registerMountAdapter(galleryMounts, {
    name: 'gallery',
    async mount(page: Page, story: string, props?: MountProps): Promise<Locator> {
      await page.goto(galleryPath);
      await page.evaluate(
        (params) => (globalThis as unknown as GalleryWindow).mount(params),
        { story, props },
      );
      return page.locator(rootSelector);
    },
  });

  return bddTest.extend<{ mount: NativeMount }>({
    mount: async ({ page }, use) => {
      const mount = async (input: string, props?: MountProps): Promise<MountResult> => {
        const story = resolveStory(input, componentStories);
        const isHtml = story === undefined;
        const root = isHtml
          ? await mountHtml(page, input, htmlMounts, galleryPath, rootSelector)
          : await galleryMounts.mount<Promise<Locator>>(page, story, props);

        return Object.assign(root, {
          update: async (nextProps?: unknown) => {
            if (isHtml) {
              if (typeof nextProps === 'string') {
                await htmlMounts.mount<Promise<Locator>>(page, nextProps);
              }
              return;
            }
            await page.evaluate(
              (params) => (globalThis as unknown as GalleryWindow).mount(params),
              { story, props: (nextProps as MountProps | undefined) ?? props },
            );
          },
          unmount: async () => {
            if (isHtml) {
              await page.locator(rootSelector).evaluate((element) => element.replaceChildren());
              return;
            }
            await page.evaluate(() => (globalThis as unknown as GalleryWindow).unmount());
          },
        }) as MountResult;
      };

      await use(mount as NativeMount);
    },
  });
}

export const test = createUniversalTest();
export { createBdd } from 'playwright-bdd';

function resolveStory(input: string, componentStories: Record<string, string>): string | undefined {
  if (!input.trimStart().startsWith('<')) {
    return input;
  }
  const tagName = input.match(/<([a-z][a-z\d-]*)\b/i)?.[1]?.toLowerCase();
  return tagName ? componentStories[tagName] : undefined;
}

function mountHtml(
  page: Page,
  markup: string,
  registry: ReturnType<typeof createMountRegistry>,
  galleryPath: string,
  rootSelector: string,
): Promise<Locator> {
  return page.goto(galleryPath).then(() => {
    // The registry's built-in HTML adapter uses #root. A custom root selector
    // is handled here so projects can keep their own component gallery root.
    if (rootSelector === '#root') {
      return registry.mount<Promise<Locator>>(page, markup);
    }
    return page.locator(rootSelector).evaluate((element, html) => {
      element.innerHTML = html;
    }, markup).then(() => page.locator(rootSelector));
  });
}
