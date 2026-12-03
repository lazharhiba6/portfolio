# Hiba Lazhar · Portfolio (Astro + Keystatic)

Live site: https://lazharhiba6.github.io/portfolio/

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- CMS:  http://localhost:4321/keystatic (sign-in details in `.env`, see `.env.example`)

Profile, experiences and skills are edited in `src/data/profile.ts`.
LinkedIn posts on the Writing page are listed in `src/data/linkedin.ts`.

## Media
- **Images**: insert, drag or paste them in the editor. They're saved to `src/assets/images/posts/<slug>/` and optimized to WebP at build time.
- **Short videos**: use **+ → Video (upload)**. Files go to `public/videos/`. Keep them small, under ~20 MB; GitHub rejects files over 100 MB.
- **Long videos**: use **+ → Video (YouTube / Vimeo)** and paste the link.

## Deploy (free, GitHub Pages)
Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). Progress shows in the repo's **Actions** tab.

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.
The repository has to be public for free GitHub Pages.

The production build is fully static. The `/keystatic` CMS only runs in dev, so write locally, commit and push.
To edit online later, switch `storage` in `keystatic.config.ts` to `{ kind: 'github', repo: 'lazharhiba6/portfolio' }` and host the site somewhere with a server.
