export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 " +
  "rounded-md font-sans font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-primary focus-visible:ring-2 " +
  "focus-visible:ring-white";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-on-accent hover:bg-accent/90",

  secondary:
    "bg-primary text-on-primary hover:bg-primary/90",

  outline:
    "border border-primary bg-transparent text-primary hover:bg-surface",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3 text-sm",
  md: "min-h-11 px-5 text-base",
  lg: "min-h-12 px-6 text-lg",
};

export function getButtonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: ButtonStyleProps = {}): string {

  return [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}