import Link from "next/link";
import { slugify } from "transliteration";

const idFrom = (children: React.ReactNode) =>
  typeof children === "string" ? slugify(children, { lowercase: true, separator: "-" }) : undefined;

/** Plain HTML for guide articles: the look comes from guides.module.scss, not Once UI. */
export const guideMdxComponents = {
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p {...props} />,
  h2: ({ children }: { children?: React.ReactNode }) => <h2 id={idFrom(children)}>{children}</h2>,
  h3: ({ children }: { children?: React.ReactNode }) => <h3 id={idFrom(children)}>{children}</h3>,
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul {...props} />,
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => <ol {...props} />,
  li: (props: React.HTMLAttributes<HTMLLIElement>) => <li {...props} />,
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => <blockquote {...props} />,
  a: ({ href = "", children }: { href?: string; children?: React.ReactNode }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
};
