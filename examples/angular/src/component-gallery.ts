import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import type { ApplicationRef } from '@angular/core';
import { ButtonComponent } from './Button';

let app: ApplicationRef | undefined;
const stories = { 'Button/Default': ButtonComponent };
const root = document.querySelector('#root')!;

declare global {
  interface Window {
    mount: (params: { story: string; props?: Record<string, unknown> }) => Promise<void>;
    unmount: () => Promise<void>;
  }
}

window.mount = async ({ story }) => {
  const component = stories[story as keyof typeof stories];
  if (!component) throw new Error(`Unknown component story: ${story}`);
  app?.destroy();
  root.innerHTML = '<app-root></app-root>';
  app = await bootstrapApplication(component);
};

window.unmount = async () => {
  app?.destroy();
  app = undefined;
};
