// Set SITE_URL at build time when deploying under a custom domain.
const url = new URL(process.env.SITE_URL || 'https://next-mdx-blog.vercel.app');

if (
  !['https:', 'http:'].includes(url.protocol) ||
  url.username ||
  url.password ||
  url.pathname !== '/' ||
  url.search ||
  url.hash
) {
  throw new Error('SITE_URL must be an HTTP(S) origin without credentials or a path.');
}

export const siteUrl = url;
