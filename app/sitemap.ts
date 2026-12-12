import { getBlogCollections, getBlogPosts } from 'app/db/blog';

const siteUrl = 'https://suhas-hoysala.github.io';

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  let collections = getBlogCollections().map((blog) => ({
    url: `${siteUrl}/blogs/${blog.slug}`,
    lastModified: blog.posts[0].metadata.publishedAt,
  }));

  let routes = ['', '/blog', '/guestbook', '/uses', '/work'].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  return [...routes, ...collections, ...blogs];
}
