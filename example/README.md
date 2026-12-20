# Playwright example

This example imports the package from its parent directory with `file:..` and
tests a Stencil counter component compiled as a custom element.

```sh
npm --prefix .. install
npm install --install-links
npx playwright install chromium
npm test
```
