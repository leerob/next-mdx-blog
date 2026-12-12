import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Uses',
  description: 'Tools and setup used by Suhas Hoysala.',
};

export default function UsesPage() {
  return (
    <section>
      <h1 className="font-medium text-2xl mb-8 tracking-tighter">
        tools & setup
      </h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p>
          This page is ready for the tools and setup I want to share. Add
          details in <code>app/uses/page.tsx</code> when ready.
        </p>
      </div>
    </section>
  );
}
