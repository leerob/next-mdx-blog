import Link from 'next/link';
import type { ReactNode } from 'react';

export default function NoteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Link href="/" className="text-sm">← Home</Link>
      <article className="mt-8">{children}</article>
    </>
  );
}
