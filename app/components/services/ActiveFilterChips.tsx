import { X } from "lucide-react";
import { useRef } from "react";

import type {
  ActiveFilterKey,
  ActiveServiceFilter,
} from "@/app/lib/data/active-service-filters";

interface ActiveFilterChipsProps {
  filters: readonly ActiveServiceFilter[];
  onRemove: (key: ActiveFilterKey) => void;
  onClearAll: () => void;
  onFocusFallback: () => void;
}

export function ActiveFilterChips({
  filters,
  onRemove,
  onClearAll,
  onFocusFallback,
}: ActiveFilterChipsProps) {
  const chipRefs = useRef<
    Partial<Record<ActiveFilterKey, HTMLButtonElement | null>>
  >({});

  function handleRemove(key: ActiveFilterKey) {
    const index = filters.findIndex((filter) => filter.key === key);

    if (index === -1) {
      return;
    }

    const nextFilter = filters[index + 1] ?? filters[index - 1];

    const nextButton = nextFilter
      ? chipRefs.current[nextFilter.key]
      : undefined;

    if (nextButton) {
      nextButton.focus();
    } else {
      onFocusFallback();
    }

    onRemove(key);
  }

  function handleClearAll() {
    onFocusFallback();
    onClearAll();
  }

  if (filters.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Active filters"
      className="min-w-0 max-w-full space-y-3"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
          Active filters
          <span
            className="
              inline-flex
              size-7
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-accent
              text-sm
              font-semibold
              text-on-accent
            "
          >
            {filters.length}
          </span>
        </h2>

        <button
          type="button"
          aria-label="Clear all active filters"
          onClick={handleClearAll}
          className="
            min-h-11
            shrink-0
            rounded-md
            px-2
            text-sm
            font-semibold
            text-primary
            underline
            underline-offset-4
            transition-colors
            hover:text-muted
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-primary
          "
        >
          Clear all
        </button>
      </div>

      <ul role="list" className="flex min-w-0 max-w-full flex-wrap gap-2">
        {filters.map((filter) => (
          <li key={filter.key} className="min-w-0 max-w-full">
            <button
              type="button"
              aria-label={`Remove ${filter.label}: ${filter.value}`}
              ref={(element) => {
                chipRefs.current[filter.key] = element;
              }}
              onClick={() => handleRemove(filter.key)}
              className="
                flex
                w-full
                min-w-0
                max-w-full
                min-h-11
                items-center
                gap-2
                rounded-full
                border
                border-primary/20
                bg-background
                px-4
                py-2
                text-left
                text-sm
                text-primary
                transition-colors
                hover:border-primary
                hover:bg-accent/10
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-primary
              "
            >
              <span className="min-w-0 flex-1 whitespace-normal [overflow-wrap:anywhere]">
                <span className="text-muted">{filter.label}:</span>{" "}
                <span className="font-semibold">{filter.value}</span>
              </span>

              <X size={16} aria-hidden="true" className="shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
