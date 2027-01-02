import { SearchX } from "lucide-react";

export function ServiceEmptyState() {
  return (
    <div
      className="
        flex flex-col items-center
        justify-center gap-4
        rounded-2xl
        border border-primary/10
        bg-background
        px-6 py-16
        text-center
      "
    >
      <div
        className="
          flex size-16
          items-center justify-center
          rounded-full
          bg-surface text-muted
        "
      >
        <SearchX size={30} aria-hidden="true" />
      </div>

      <h3 className="font-heading text-2xl font-bold text-primary">
        No services found
      </h3>

      <p className="max-w-sm text-sm leading-relaxed text-muted">
         Try changing your search term or adjusting your filters
         to find a suitable recovery service.
      </p>
    </div>
  );
}
