/**
 * Canonical site origin, resolved in priority order:
 * 1. NEXT_PUBLIC_SITE_URL (set this on Vercel when a custom domain is attached)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (automatic on Vercel production deploys)
 * 3. VERCEL_URL (automatic on Vercel preview deploys)
 * 4. http://localhost:3000 (local development)
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) {
    return /^https?:\/\//.test(configured)
      ? configured
      : `https://${configured}`;
  }

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production.replace(/\/$/, "")}`;

  const preview = process.env.VERCEL_URL;
  if (preview) return `https://${preview.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}
