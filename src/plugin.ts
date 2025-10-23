import { createPlugin, createComponentExtension } from '@backstage/core-plugin-api';

export const harnessAdditionalInfoPlugin = createPlugin({
  id: 'harness-additional-info',
});

export const HarnessAdditionalInfoCard = harnessAdditionalInfoPlugin.provide(
  createComponentExtension({
    name: 'HarnessAdditionalInfoCard',
    component: {
      lazy: () => 
        import('./components/HarnessAdditionalInfoCard').then(m => m.HarnessAdditionalInfoCard),
    },
  }),
);
