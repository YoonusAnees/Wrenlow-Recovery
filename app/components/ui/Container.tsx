import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ContainerSize = "narrow" | "default" | "wide";

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
  children: ReactNode;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-3xl",
  default: "max-w-7xl",
  wide: "max-w-[90rem]",
};

export function Container({
  children,
  size = "default",
  className = "",
  ...props
}: ContainerProps) {
  const baseClasses = "mx-auto w-full px-4 sm:px-6 lg:px-8";

  const classes = [baseClasses, sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
