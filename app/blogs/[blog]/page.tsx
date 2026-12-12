import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogCollections } from 'app/db/blog';

export default function BlogCollectionPage({ params }) {
  let collection = getBlogCollections().find(
    (blog) => blog.slug === params.blog
  );

  if (!collection) {
    notFound();
  }

  return (
    <section>
      <Link
        href="/blog"
        className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline"
      >
        ← All blogs
      </Link>
      <h1 className="font-medium text-2xl mt-6 tracking-tighter">
        {collection.title}
      </h1>
      {collection.description && (
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          {collection.description}
        </p>
      )}
      <div className="mt-8 space-y-6">
        {collection.posts.map((post) => (
          <article key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="hover:underline">
              <h2 className="font-medium tracking-tight">
                {post.metadata.title}
              </h2>
            </Link>
            <time
              className="mt-1 block text-xs text-neutral-500"
              dateTime={post.metadata.publishedAt}
            >
              {post.metadata.publishedAt}
            </time>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              {post.metadata.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
