# Playwright example

This example imports the package from the repository root with `file:../..`.
Its Cucumber step inserts `<button></button>` into `#root`, clicks it, and checks
that it is visible.

```sh
npm --prefix ../.. install
npm install --install-links
npx playwright install chrome
npm run test:ct
```
