import { config, collection, singleton, fields } from '@keystatic/core'
import { wrapper, block } from '@keystatic/core/content-components'

const sidebarField = fields.ignored()

const contentField = fields.markdoc({
  label: 'Content',
  options: {},
  components: {
    aside: wrapper({
      label: 'Aside',
      description: 'Note, caution, tip, or danger callout box',
      schema: {
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Note', value: 'note' },
            { label: 'Tip', value: 'tip' },
            { label: 'Caution', value: 'caution' },
            { label: 'Danger', value: 'danger' },
          ],
          defaultValue: 'note',
        }),
      },
    }),
    card: wrapper({
      label: 'Card',
      description: 'Starlight card with title and optional icon',
      schema: {
        title: fields.text({ label: 'Title' }),
        icon: fields.text({ label: 'Icon (Starlight icon name)', validation: { isRequired: false } }),
      },
    }),
    cardgrid: wrapper({
      label: 'Card Grid',
      description: 'Two-column grid of cards',
      schema: {
        stagger: fields.checkbox({ label: 'Stagger animation', defaultValue: false }),
      },
    }),
    badge: block({
      label: 'Badge',
      description: 'Inline status badge (e.g. Calibrated)',
      schema: {
        text: fields.text({ label: 'Text' }),
        variant: fields.select({
          label: 'Variant',
          options: [
            { label: 'Default', value: 'default' },
            { label: 'Calibrated (teal)', value: 'calibrated' },
            { label: 'Gated (indigo)', value: 'gated' },
            { label: 'Note', value: 'note' },
            { label: 'Caution', value: 'caution' },
            { label: 'Danger', value: 'danger' },
          ],
          defaultValue: 'default',
        }),
      },
    }),
  },
})

const basicFrontmatter = {
  title: fields.text({ label: 'Title' }),
  description: fields.text({ label: 'Description', multiline: true }),
  sidebar: sidebarField,
}

const collectionFrontmatter = {
  description: fields.text({ label: 'Description', multiline: true }),
  sidebar: sidebarField,
}

export default config({
  storage:
    process.env.NODE_ENV === 'production'
      ? { kind: 'github', repo: 'prashantUCSB/tcr-wiki' }
      : { kind: 'local' },

  ui: {
    brand: { name: 'TCR Wiki' },
    navigation: {
      Content: ['tools', 'toolsTechnical', 'processes', 'showcase'],
      Pages: ['homepage', 'facility', 'safety', 'showcaseIndex', 'processesIndex'],
    },
  },

  collections: {
    tools: collection({
      label: 'Tool Pages (public)',
      slugField: 'title',
      path: 'src/content/docs/tools/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        ...collectionFrontmatter,
        content: contentField,
      },
    }),

    toolsTechnical: collection({
      label: 'Tool Technical SOPs (gated)',
      slugField: 'title',
      path: 'src/content/docs/tools/*/technical',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        ...collectionFrontmatter,
        content: contentField,
      },
    }),

    processes: collection({
      label: 'Process Guides',
      slugField: 'title',
      path: 'src/content/docs/processes/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        ...collectionFrontmatter,
        content: contentField,
      },
    }),

    showcase: collection({
      label: 'Showcase Pages',
      slugField: 'title',
      path: 'src/content/docs/showcase/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        ...collectionFrontmatter,
        content: contentField,
      },
    }),
  },

  singletons: {
    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/docs/index',
      format: { contentField: 'content' },
      schema: {
        ...basicFrontmatter,
        template: fields.ignored(),
        hero: fields.ignored(),
        content: contentField,
      },
    }),
    facility: singleton({
      label: 'Facility & Access',
      path: 'src/content/docs/about/facility',
      format: { contentField: 'content' },
      schema: { ...basicFrontmatter, content: contentField },
    }),
    safety: singleton({
      label: 'Safety & Onboarding',
      path: 'src/content/docs/about/safety',
      format: { contentField: 'content' },
      schema: { ...basicFrontmatter, content: contentField },
    }),
    processesIndex: singleton({
      label: 'Processes — Overview',
      path: 'src/content/docs/processes/index',
      format: { contentField: 'content' },
      schema: { ...basicFrontmatter, content: contentField },
    }),
    showcaseIndex: singleton({
      label: 'Showcase — Overview',
      path: 'src/content/docs/showcase/index',
      format: { contentField: 'content' },
      schema: { ...basicFrontmatter, content: contentField },
    }),
  },
})
