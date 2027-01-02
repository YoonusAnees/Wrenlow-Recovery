import { SearchX, ListX, RotateCcw } from "lucide-react";

import { Button } from "@/app/components/ui/Button";

type ServiceEmptyStateProps =
  | {
      reason: "no-matches";
      onReset: () => void;
    }
  | {
      reason: "empty-catalogue";
      onReset?: never;
    };

export function ServiceEmptyState(props: ServiceEmptyStateProps) {
  const isCatalogueEmpty = props.reason === "empty-catalogue";

  const Icon = isCatalogueEmpty ? ListX : SearchX;

  const title = isCatalogueEmpty
    ? "No services available"
    : "No services found";

  const description = isCatalogueEmpty
    ? "There are currently no recovery services listed in our catalogue."
    : "Try changing your search term or adjusting your filters to find a suitable recovery service.";

  return (
    <div
      className="
        flex
        min-w-0
        flex-col
        items-center
        rounded-2xl
        border
        border-primary/10
        bg-background
        px-6
        py-12
        text-center
        shadow-sm
        sm:px-10
        sm:py-16
      "
    >
      <div
        className="
          mb-5
          flex
          size-20
          items-center
          justify-center
          rounded-full
          bg-surface
          text-muted
        "
      >
        <Icon size={36} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <h3 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>

      {props.reason === "no-matches" && (
        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={props.onReset}
          className="mt-6 w-full gap-2 sm:w-auto"
        >
          <RotateCcw size={18} aria-hidden="true" />
          Reset all filters
        </Button>
      )}
    </div>
  );
}
