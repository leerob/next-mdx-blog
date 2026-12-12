export default function Page() {
  return (
    <section>
      <h1 className="font-medium text-2xl mb-8 tracking-tighter">projects</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p>
          This site brings together writing in separate, topic-focused blogs.
          The blog system is built with Next.js and MDX so new collections and
          posts can be added as files.
        </p>
        <p>
          Browse the <a href="/blog">blogs</a> to see what has been published.
        </p>
      </div>
    </section>
  );
}
