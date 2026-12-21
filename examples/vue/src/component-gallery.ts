import { createApp, type App } from 'vue';
import Counter from './Counter.vue';

let app: App | undefined;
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
  app?.unmount();
  app = createApp(component, props ?? {});
  app.mount('#root');
};

window.unmount = async () => {
  app?.unmount();
  app = undefined;
};
