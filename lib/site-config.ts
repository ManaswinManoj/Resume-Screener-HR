/**
 * Central URL config for self-hosted mode.
 * Product flows (screening, demo) live in this app unless NEXT_PUBLIC_MAIN_APP_URL is set.
 */

export const APP_HOME = '/tools/screening';
export const APP_LOGIN = '/tools/screening';
export const APP_DEMO = '/demo';

const appBaseOverride = (): string | null => {
  const url = process.env.NEXT_PUBLIC_MAIN_APP_URL?.replace(/\/$/, '');
  return url || null;
};

/** Primary CTA — screening tool on this site by default. */
export function appHomeHref(): string {
  const base = appBaseOverride();
  return base ? `${base}/` : APP_HOME;
}

/** Sign-up / get-started links. */
export function appLoginHref(): string {
  const base = appBaseOverride();
  return base ? `${base}/login` : APP_LOGIN;
}

/** Navbar dashboard button when hs_auth cookie is present. */
export function appDashboardHref(isLoggedIn: boolean): string {
  const base = appBaseOverride();
  if (base) return isLoggedIn ? base : `${base}/login`;
  return APP_HOME;
}

/** Paid plan checkout — contact form on this site when no external app URL. */
export function checkoutHref(planSlug: string, yearly: boolean): string {
  const base = appBaseOverride();
  const qs = `cycle=${yearly ? 'yearly' : 'monthly'}&from=pricing`;
  if (base) return `${base}/checkout/${planSlug}?${qs}`;
  return `/contact?plan=${planSlug}&${qs}`;
}

/** Canonical origin for sitemap, OG, JSON-LD. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3001')
);

/** @deprecated Use appHomeHref() — kept for existing imports. */
export const hsRedirect = appHomeHref();
