import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ViewTransition } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { siteUrl } from './site';

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900'
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: { canonical: './' },
  title: {
    default: 'John Smith',
    template: '%s | John Smith'
  },
  description: 'My portfolio, blog, and personal website.'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="flex min-h-dvh flex-col justify-between bg-white px-6 py-10 tracking-tight text-gray-900 antialiased sm:px-8 sm:py-16 dark:bg-zinc-950 dark:text-zinc-200">
        <ViewTransition>
          <main className="mx-auto w-full max-w-[60ch] min-w-0">
            {children}
          </main>
        </ViewTransition>
        <Footer />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}

const links = [
  { name: '@johnsmith', url: 'https://x.com/johnsmith' },
  { name: 'youtube', url: 'https://www.youtube.com/@johnsmith' },
  { name: 'linkedin', url: 'https://www.linkedin.com/in/johnsmith' },
  { name: 'github', url: 'https://github.com/johnsmith' }
];

function Footer() {
  return (
    <footer className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-zinc-400">
      {links.map(({ name, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
    </footer>
  );
}
