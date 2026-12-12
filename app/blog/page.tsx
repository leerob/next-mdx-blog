import Link from 'next/link';
import { getBlogCollections } from 'app/db/blog';

export const metadata = {
  title: 'Blogs',
  description: 'Writing by topic from Suhas Hoysala.',
};

export default function BlogPage() {
  let collections = getBlogCollections();

  return (
    <section className="space-y-8">
      <div>
        <h1 className="font-medium text-2xl tracking-tighter">blogs</h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Separate collections for different topics.
        </p>
      </div>
      {collections.length === 0 ? (
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          No posts yet. Add an MDX post inside a folder under{' '}
          <code>content/</code> to create your first blog.
        </p>
      ) : (
        <div className="space-y-5">
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              href={`/blogs/${collection.slug}`}
              className="block rounded-lg border border-neutral-200 dark:border-neutral-800 p-4 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-medium tracking-tight">
                  {collection.title}
                </h2>
                <span className="text-xs text-neutral-500">
                  {collection.posts.length}{' '}
                  {collection.posts.length === 1 ? 'post' : 'posts'}
                </span>
              </div>
              {collection.description && (
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  {collection.description}
                </p>
              )}
              <p className="mt-3 text-xs text-neutral-500">
                Latest: {collection.posts[0].metadata.title}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
