import { config, collection, fields } from '@keystatic/core';
import { block } from '@keystatic/core/content-components';

// Where the CMS saves:
// - On the live site (Vercel): straight to the GitHub repository, after
//   signing in with GitHub. Each save is a commit, and Vercel then rebuilds
//   the site. Pull before editing files on your computer.
// - On this computer (`npm run dev`): to the files on disk. Commit and push
//   to publish. Set PUBLIC_CMS_STORAGE=github to use GitHub here too (needed
//   once, to create the GitHub App the live CMS signs in with).
const useGitHub = import.meta.env.PROD || import.meta.env.PUBLIC_CMS_STORAGE === 'github';

export default config({
  storage: useGitHub
    ? { kind: 'github', repo: 'lazharhiba6/portfolio' }
    : { kind: 'local' },
  ui: { brand: { name: 'Hiba Lazhar' } },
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
