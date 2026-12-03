# Hiba Lazhar · Portfolio (Astro + Keystatic)

Live site: https://hiba-lazhar.vercel.app (hosted free on Vercel)
CMS: https://hiba-lazhar.vercel.app/keystatic (sign in with GitHub)

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- CMS on this computer: http://localhost:4321/keystatic (username and password in `.env`, see `.env.example`)
- CMS online: `/keystatic` on the live site, signing in with GitHub

Profile, experiences and skills are edited in `src/data/profile.ts`.
LinkedIn posts on the Writing page are listed in `src/data/linkedin.ts`.

## Media
- **Images**: insert, drag or paste them in the editor. They're saved to `src/assets/images/posts/<slug>/` and optimized to WebP at build time.
- **Short videos**: use **+ → Video (upload)**. Files go to `public/videos/`. Keep them small, under ~20 MB; GitHub rejects files over 100 MB.
- **Long videos**: use **+ → Video (YouTube / Vimeo)** and paste the link.

## Deploy (free, Vercel Hobby)
Vercel rebuilds the site on every push to `main`, including every save made in
the online CMS (each save is a commit). Pages are static; only `/keystatic` runs
as a server function.

The online CMS signs in through a GitHub App. Its four settings
(`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`,
`PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) go in Vercel → Settings → Environment Variables.
To create the app: put `PUBLIC_CMS_STORAGE=github` in `.env`, run `npm run dev`,
open http://localhost:4321/keystatic and follow the steps; Keystatic writes the
four values to `.env`. Then remove `PUBLIC_CMS_STORAGE` again.
In the GitHub App's settings, add the live callback URL:
`https://<your-site>/api/keystatic/github/oauth/callback`.

Online saves land on GitHub, so run `git pull` before editing on this computer.
