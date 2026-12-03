// Username and password for the Keystatic CMS at /keystatic.
//
// Set them in the .env file at the project root:
//   CMS_USERNAME=...
//   CMS_PASSWORD=...
// then restart `npm run dev`. Until both are set, the CMS stays locked.
//
// This only runs with `npm run dev`: the published site is static and has
// no CMS, so there is nothing to sign in to there.
import { getSecret } from 'astro:env/server';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE = 'cms_session';
const MAX_AGE = 60 * 60 * 24 * 7; // stay signed in for a week

export function credentials() {
  const username = getSecret('CMS_USERNAME') ?? '';
  const password = getSecret('CMS_PASSWORD') ?? '';
  return username && password ? { username, password } : null;
}

// Compares hashes, so the time taken doesn't reveal how much of the value matched.
const digest = (value: string) => createHash('sha256').update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function checkLogin(username: string, password: string) {
  const expected = credentials();
  if (!expected) return false;
  // Check both, so a wrong username takes as long as a wrong password.
  const userOk = same(username, expected.username);
  const passOk = same(password, expected.password);
  return userOk && passOk;
}

// The session cookie is "<expiry>.<signature>". The signature is keyed on the
// username and password, so changing either one signs everybody out.
function sign(expiry: number, c: { username: string; password: string }) {
  return createHmac('sha256', `${c.username}\n${c.password}`)
    .update(`cms-session:${expiry}`)
    .digest('base64url');
}

export function newSession() {
  const c = credentials();
  if (!c) throw new Error('CMS_USERNAME and CMS_PASSWORD are not set');
  const expiry = Math.floor(Date.now() / 1000) + MAX_AGE;
  return `${expiry}.${sign(expiry, c)}`;
}

export function isSignedIn(cookie: string | undefined) {
  const c = credentials();
  if (!c || !cookie) return false;
  const [rawExpiry, signature] = cookie.split('.');
  const expiry = Number(rawExpiry);
  if (!signature || !Number.isInteger(expiry) || expiry < Date.now() / 1000) return false;
  return same(signature, sign(expiry, c));
}

export function cookieOptions(secure: boolean) {
  return { path: '/', httpOnly: true, sameSite: 'lax' as const, secure, maxAge: MAX_AGE };
}
