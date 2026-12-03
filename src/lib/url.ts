// Links inside the site. On GitHub Pages the site lives under /portfolio/
// (see `base` in astro.config.mjs), so internal links go through this to get
// that prefix: url('/experience/') -> '/portfolio/experience/'.
// In `npm run dev` there is no prefix and links stay as they are.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => (path.startsWith('/') ? base + path : path);
