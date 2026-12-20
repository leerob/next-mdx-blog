import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import { Fragment, type ComponentPropsWithoutRef } from 'react';
import { parse } from 'sugar-high/core';
import { lang, languages } from 'sugar-high/lang';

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

function Code({ children, className, ...props }: ComponentPropsWithoutRef<'code'>) {
  const fence = className?.match(/\blanguage-(\S+)/)?.[1];
  const language = fence && lang(fence);
  const preset = language && languages.find(({ id }) => id === language);

  if (!preset || typeof children !== 'string') {
    return <code className={className} {...props}>{children}</code>;
  }

  // Render tokens as text so React escapes HTML in code samples.
  const { lines } = parse(children, preset.config);
  return (
    <code className={className} {...props}>
      {lines.map(({ index, tokens }) => (
        <Fragment key={index}>
          {index > 0 ? '\n' : null}
          {tokens.map(({ type, value }, i) =>
            type === 'space' || type === 'identifier' ? value : (
              <span className={`sh-${type}`} key={i}>{value}</span>
            )
          )}
        </Fragment>
      ))}
    </code>
  );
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
