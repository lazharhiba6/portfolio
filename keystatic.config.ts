import { config, collection, fields } from '@keystatic/core';
import { block } from '@keystatic/core/content-components';

export default config({
  // "local" = edit files on disk while `npm run dev` runs.
  // Switch to { kind: 'github', repo: 'you/blog' } later to edit online.
  storage: { kind: 'local' },
  ui: { brand: { name: 'My Blog' } },
  collections: {
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'pubDate'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        pubDate: fields.date({ label: 'Publish date', defaultValue: { kind: 'today' } }),
        cover: fields.image({
          label: 'Cover image',
          directory: 'src/assets/images/posts',
          publicPath: '../../assets/images/posts/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (p) => p.value,
        }),
        draft: fields.checkbox({ label: 'Draft', defaultValue: false }),
        content: fields.markdoc({
          label: 'Content',
          extension: 'mdoc',
          options: {
            // Images dropped/pasted into the editor are saved here
            image: {
              directory: 'src/assets/images/posts',
              publicPath: '../../assets/images/posts/',
            },
          },
          components: {
            video: block({
              label: 'Video (upload)',
              description: 'Short mp4/webm clip stored in the repo',
              schema: {
                src: fields.file({
                  label: 'Video file',
                  directory: 'public/videos',
                  publicPath: '/videos/',
                  validation: { isRequired: true },
                }),
                caption: fields.text({ label: 'Caption' }),
                autoplay: fields.checkbox({
                  label: 'Autoplay (muted, looping, like a GIF)',
                  defaultValue: false,
                }),
              },
            }),
            embed: block({
              label: 'Video (YouTube / Vimeo)',
              description: 'Paste a YouTube or Vimeo link',
              schema: {
                url: fields.url({ label: 'Video URL', validation: { isRequired: true } }),
                caption: fields.text({ label: 'Caption' }),
              },
            }),
          },
        }),
      },
    }),
  },
});
