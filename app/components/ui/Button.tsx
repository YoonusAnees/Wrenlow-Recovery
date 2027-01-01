import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { getButtonClasses, type ButtonStyleProps } from "./button-styles";

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "className" | "children"
> &
  ButtonStyleProps & {
    children: ReactNode;
  };

export function Button({
  children,
  variant,
  size,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const classes = getButtonClasses({
    variant,
    size,
    className,
  });

  return (
    <button
      type={type}
      className={`${classes} disabled:cursor-not-allowed disabled:opacity-50`}
      {...props}
    >
      {children}
    </button>
  );
}
