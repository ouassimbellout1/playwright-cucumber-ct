# Stencil example

This example serves the Stencil Button component through Vite. Its Cucumber steps use the package-provided universal `mount` fixture to mount `<button-component>` from the `Button/Default` gallery story and raw HTML with `mount('<button>Save</button>')`. No example-owned Playwright fixture is required.

From this folder, run:

```sh
npm --prefix ../.. install
npm --prefix ../.. run build
npm ci --install-links --ignore-scripts
npx playwright install chrome
../../node_modules/.bin/tsc --noEmit -p tsconfig.json
npm run test:ct
```
