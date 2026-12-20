import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import { codeToTokens, isSupportedLanguage, type Theme } from '@pierre/highlights';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

function MdxLink({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) {
  if (href?.startsWith('/') && !href.startsWith('//')) {
    return <Link href={href} {...props}>{children}</Link>;
  }

  if (href && /^(?:https?:)?\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" {...props} rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <a href={href} {...props}>{children}</a>;
}

const theme: Theme = {
  name: 'Blog',
  appearance: 'dark',
  style: {
    syntax: {
      comment: '#969dbd',
      keyword: '#bb9af7',
      function: '#7aa2f7',
      type: '#7aa2f7',
      string: '#9ece6a',
      property: '#73daca',
      number: '#e0af68',
      constant: '#e0af68',
      tag: '#89ddff'
    }
  }
};

function Code({ children, className, ...props }: ComponentPropsWithoutRef<'code'>) {
  const lang = className?.match(/\blanguage-(\S+)/)?.[1]?.toLowerCase();
  if (!lang || !isSupportedLanguage(lang) || typeof children !== 'string') {
    return <code className={className} {...props}>{children}</code>;
  }

  // Leave unstyled runs and line breaks as plain text. React escapes both.
  const { tokens } = codeToTokens(children, { lang, theme });
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const line of tokens) {
    for (const { color, content, offset } of line) {
      if (!color || !content.trim()) continue;
      if (offset > cursor) parts.push(children.slice(cursor, offset));
      parts.push(<span key={offset} style={{ color }}>{content}</span>);
      cursor = offset + content.length;
    }
  }
  parts.push(children.slice(cursor));
  return <code className={className} {...props}>{parts}</code>;
}

function Table({ data }: { data: { headers: string[]; rows: string[][] } }) {
  return (
    <table>
      <thead>
        <tr>
          {data.headers.map((header, index) => (
            <th scope="col" key={index}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CodeBlock(props: ComponentPropsWithoutRef<'pre'>) {
  // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll long lines.
  return <pre tabIndex={0} {...props} />;
}

const components = {
  a: MdxLink,
  code: Code,
  pre: CodeBlock,
  Table
} satisfies MDXComponents;

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
