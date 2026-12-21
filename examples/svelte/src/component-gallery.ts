import { mount, unmount } from 'svelte';
import Counter from './Counter.svelte';

let instance: ReturnType<typeof mount> | undefined;
const stories = { 'Counter/Default': Counter };

declare global {
  interface Window {
    mount: (params: { story: string; props?: Record<string, unknown> }) => Promise<void>;
    unmount: () => Promise<void>;
  }
}

window.mount = async ({ story, props }) => {
  const component = stories[story as keyof typeof stories];
  if (!component) throw new Error(`Unknown component story: ${story}`);
  if (instance) unmount(instance);
  instance = mount(component, { target: document.querySelector('#root')!, props: props ?? {} });
};

window.unmount = async () => {
  if (instance) unmount(instance);
  instance = undefined;
};
