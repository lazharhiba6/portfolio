import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

// Renders the custom blocks inserted from the Keystatic editor
export default defineMarkdocConfig({
  tags: {
    video: {
      render: component('./src/components/Video.astro'),
      attributes: {
        src: { type: String, required: true },
        caption: { type: String },
        autoplay: { type: Boolean },
      },
    },
    embed: {
      render: component('./src/components/Embed.astro'),
      attributes: {
        url: { type: String, required: true },
        caption: { type: String },
      },
    },
  },
});
