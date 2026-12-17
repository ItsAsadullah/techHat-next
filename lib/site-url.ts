// Canonical site URL. The old domain techhat.shop must never be used for
// canonical/OG/sitemap URLs even if a stale NEXT_PUBLIC_APP_URL env var
// still points there (that kept the site out of Google's index).
const raw = process.env.NEXT_PUBLIC_APP_URL;
export const SITE_URL =
  raw && !raw.includes('techhat.shop') ? raw.replace(/\/$/, '') : 'https://techhat.com.bd';
