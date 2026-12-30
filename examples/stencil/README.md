# Stencil example

This example serves the Stencil Button component through Vite. Its Cucumber steps use the package-provided `mount` fixture with the `Button/Default` story ID and raw HTML with `mount('<button>Save</button>')`. The gallery resolves the story using Stencil; no example-owned Playwright fixture is required.

From this folder, run:

```sh
npm --prefix ../.. install
npm --prefix ../.. run build
npm ci --install-links --ignore-scripts
npx playwright install chrome
../../node_modules/.bin/tsc --noEmit -p tsconfig.json
npm run test:ct
```
