type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingSize = "sm" | "md" | "lg";

type HeadingAlignment = "left" | "center";

type HeadingTone = "default" | "inverse";

export interface SectionHeadingProps {
  title: string;
  description?: string;
  as?: HeadingElement;
  size?: HeadingSize;
  align?: HeadingAlignment;
  tone?: HeadingTone;
  headingId?: string;
  className?: string;
}

const sizeClasses: Record<HeadingSize, string> = {
  sm: "text-2xl sm:text-3xl font-semibold",

  md: "text-3xl sm:text-4xl font-bold",

  lg: "text-4xl sm:text-5xl lg:text-6xl font-bold",
};

const alignmentClasses: Record<HeadingAlignment, string> = {
  left: "text-left",
  center: "mx-auto text-center",
};

const toneClasses = {
  default: {
    heading: "text-primary",
    description: "text-muted",
  },

  inverse: {
    heading: "text-on-primary",
    description: "text-on-primary/80",
  },
};

export function SectionHeading({
  title,
  description,
  as: Heading = "h2",
  size = "md",
  align = "left",
  tone = "default",
  headingId,
  className = "",
}: SectionHeadingProps) {
  const wrapperClasses = [
    "max-w-2xl space-y-3",
    alignmentClasses[align],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const headingClasses = [
    "font-heading leading-tight",
    sizeClasses[size],
    toneClasses[tone].heading,
  ].join(" ");

  return (
    <div className={wrapperClasses}>
      <Heading id={headingId} className={headingClasses}>
        {title}
      </Heading>

      {description && (
        <p
          className={`font-sans text-base leading-relaxed ${toneClasses[tone].description}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
