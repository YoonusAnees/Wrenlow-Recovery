import Link from "next/link";

import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { getButtonClasses, type ButtonStyleProps } from "./button-styles";

export type ButtonLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "children"
> &
  ButtonStyleProps & {
    href: string;
    children: ReactNode;
  };

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses({
    variant,
    size,
    className,
  });

  const isInternal = href.startsWith("/") && !href.startsWith("//");

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
