import type { ComponentPropsWithoutRef, ReactNode } from "react";

type BadgeVariant = "neutral" | "primary" | "accent" | "outline";

type BadgeSize = "sm" | "md";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "border-transparent bg-surface text-foreground",

  primary: "border-transparent bg-primary text-on-primary",

  accent: "border-transparent bg-accent text-on-accent",

  outline: "border-muted bg-transparent text-primary",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export function Badge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
  ...props
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-1 " +
    "w-fit rounded-full border " +
    "font-sans font-semibold";

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
