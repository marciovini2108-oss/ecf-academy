import type { AnchorHTMLAttributes, ReactNode } from "react";

type ExternalLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "rel" | "target"
> & {
  href: string;
  children: ReactNode;
};

export function ExternalLink({
  href,
  children,
  className,
  ...props
}: ExternalLinkProps) {
  const classes = ["external-link", className].filter(Boolean).join(" ");

  return (
    <a
      {...props}
      className={classes}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="external-link-cue" aria-hidden="true">
        ↗
      </span>
      <span className="visually-hidden"> (abre em nova aba)</span>
    </a>
  );
}
