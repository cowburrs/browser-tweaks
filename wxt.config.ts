import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Browser Tweaks',
    browser_specific_settings: {
      gecko: {
        id: 'misc-browser-tweaks@cowburrs',
        data_collection_permissions: { required: ['none'] },
      },
    },
  },
});
