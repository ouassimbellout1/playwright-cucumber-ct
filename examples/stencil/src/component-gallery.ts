const stories = { 'Counter/Default': '<counter-component></counter-component>' };
const root = document.querySelector('#root')!;

declare global {
  interface Window {
    mount: (params: { story: string; props?: Record<string, unknown> }) => Promise<void>;
    unmount: () => Promise<void>;
  }
}

window.mount = async ({ story }) => {
  const html = stories[story as keyof typeof stories];
  if (!html) throw new Error(`Unknown component story: ${story}`);
  root.innerHTML = html;
};

window.unmount = async () => {
  root.replaceChildren();
};

export {};
