// Sends anyone who isn't signed in from the CMS to the login page.
// Added by the cmsLogin() integration in astro.config.mjs (dev only).
import { defineMiddleware } from 'astro:middleware';
import { COOKIE, isSignedIn } from './auth';

// The routes Keystatic adds: its admin pages and the API it saves through.
const CMS_ROUTE = /^\/(api\/)?keystatic(\/|$)/i;

export const onRequest = defineMiddleware((context, next) => {
  let path = context.url.pathname;
  try { path = decodeURIComponent(path); } catch {}
  const isCms = CMS_ROUTE.test(context.routePattern) || CMS_ROUTE.test(path);
  if (!isCms || isSignedIn(context.cookies.get(COOKIE)?.value)) return next();

  if (/^\/api\//i.test(path)) {
    return new Response('Sign in at /cms-login first.', { status: 401 });
  }
  const back = context.url.pathname + context.url.search;
  return context.redirect(`/cms-login?next=${encodeURIComponent(back)}`);
});
