import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'playwright-example',
  srcDir: 'src',
  outputTargets: [
    {
      type: 'dist-custom-elements',
      dir: 'dist/components',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
  ],
};
