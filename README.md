# next-mdx-blog

A statically rendered blog built with the Next.js App Router, React, MDX, and Tailwind CSS. It includes syntax highlighting, light and dark themes, a sitemap, and optional Postgres redirects.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fleerob%2Fnext-mdx-blog)

## Run locally

Use Node.js 24 or newer and the pnpm version pinned in `package.json`. No database or API keys are required.

```sh
git clone https://github.com/leerob/next-mdx-blog.git
cd next-mdx-blog
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Turbopack runs by default. Inter ships with the project dependencies, so builds can run without contacting a font service.

## Publish a note

1. Edit `app/page.mdx` for the homepage and `app/layout.tsx` for the site title, description, and footer links.
2. Create `app/n/my-note/page.mdx` and link to `/n/my-note` from the homepage. Use a title, a description, and one top-level heading.

```mdx
export const metadata = {
  title: 'My first note',
  description: 'What I learned building my blog.',
};

# My first note

Write Markdown and JSX here.
```

The sitemap discovers notes under `app/n` automatically. Use language names on fenced code blocks, such as `js`, `css`, or `bash`. [Pierre Highlights](https://diffs.com/highlights) runs on the server and renders colored tokens at build time. Inline code and unknown languages stay plain. The [Rust MDX compiler](https://nextjs.org/docs/app/api-reference/config/next-config-js/mdxRs) is experimental and configured for GitHub-flavored Markdown. Only commit trusted MDX because it can run JavaScript.

## Deploy

Set `SITE_URL` to your public origin, such as `https://blog.example.com`, before building. Canonical links, `robots.txt`, and `sitemap.xml` default to `https://next-mdx-blog.vercel.app`. For local overrides, use `.env.local`.

Run `pnpm build` followed by `pnpm start` to serve the production site. On Vercel, enable [Web Analytics](https://vercel.com/analytics) in the project dashboard. The analytics component only loads on Vercel.

## Optional redirects

Set `POSTGRES_URL` in your local or deployment environment and grant the application read access to this table. Remote connections require a trusted TLS certificate matching the database hostname. For local development, loopback hosts use the driver's connection settings.

```sql
CREATE TABLE redirects (
  id SERIAL PRIMARY KEY,
  source VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  permanent BOOLEAN NOT NULL
);

INSERT INTO redirects (source, destination, permanent)
VALUES ('/old-post', '/n/1', true);
```

Restrict write access to trusted editors. Changes take effect on the next build or development server restart. Leave `POSTGRES_URL` unset to skip the query.

## Verify changes

```sh
pnpm audit
pnpm lint
pnpm typecheck
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm test
```

Playwright starts the production server on port 3100. The suite checks canonical URLs, sitemap coverage, security headers, navigation, and accessibility on desktop and narrow screens.
