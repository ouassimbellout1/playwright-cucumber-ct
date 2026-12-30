import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from './Button';

const root = createRoot(document.querySelector('#root')!);
const stories = {
  'Button/Default': () => createElement(Button, { initial: 4 }),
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
