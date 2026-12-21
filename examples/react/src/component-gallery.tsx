import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Counter } from './Counter';

const root = createRoot(document.querySelector('#root')!);
const stories = {
  'Counter/Default': () => createElement(Counter),
};

declare global {
  interface Window {
    mount: (params: { story: string; props?: Record<string, unknown> }) => Promise<void>;
    unmount: () => Promise<void>;
  }
}

window.mount = async ({ story }) => {
  const renderStory = stories[story as keyof typeof stories];
  if (!renderStory) throw new Error(`Unknown component story: ${story}`);
  root.render(renderStory());
};

window.unmount = async () => root.unmount();
