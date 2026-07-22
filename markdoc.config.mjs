import { defineMarkdocConfig, component } from '@astrojs/markdoc/config'

export default defineMarkdocConfig({
  tags: {
    aside: {
      render: component('./src/components/markdoc/Aside.astro'),
      attributes: {
        type: { type: String, default: 'note' },
      },
    },
    card: {
      render: component('./src/components/markdoc/Card.astro'),
      attributes: {
        title: { type: String, required: true },
        icon: { type: String },
      },
    },
    cardgrid: {
      render: component('./src/components/markdoc/CardGrid.astro'),
      attributes: {
        stagger: { type: Boolean },
      },
    },
    badge: {
      render: component('./src/components/markdoc/Badge.astro'),
      selfClosing: true,
      attributes: {
        text: { type: String, required: true },
        variant: { type: String, default: 'default' },
        size: { type: String },
      },
    },
  },
})
