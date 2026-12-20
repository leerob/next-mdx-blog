import { glob } from 'node:fs/promises';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { siteUrl } from './site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = [];
  for await (const file of glob('**/page.mdx', { cwd: 'app/n' })) {
    const slug = file
      .split(path.sep)
      .slice(0, -1)
      .map(encodeURIComponent)
      .join('/');
    notes.push(new URL(`/n/${slug}`, siteUrl).href);
  }

  return [siteUrl.href, ...notes.sort()].map((url) => ({ url }));
}
