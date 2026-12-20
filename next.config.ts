import createMDX from '@next/mdx';
import type { NextConfig } from 'next';
import postgres from 'postgres';

const nextConfig: NextConfig = {
  pageExtensions: ['mdx', 'ts', 'tsx'],
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src-attr 'none'"
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      }
    ];
  },
  async redirects() {
    const url = process.env.POSTGRES_URL;
    if (!url) return [];

    const { hostname } = new URL(url);
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
    const sql = postgres(url, {
      max: 1,
      ssl: local ? undefined : 'verify-full'
    });

    try {
      const rows = await sql`
        SELECT source, destination, permanent FROM redirects
      `;
      return rows.map(({ source, destination, permanent }) => ({
        source,
        destination,
        permanent
      }));
    } finally {
      await sql.end();
    }
  },
  // The Rust compiler supports GitHub-flavored Markdown without JS plugins.
  experimental: {
    mdxRs: { mdxType: 'gfm' }
  }
};

export default createMDX()(nextConfig);
