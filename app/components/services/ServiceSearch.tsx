import { useId, useRef, type RefObject } from "react";
import { Search, X } from "lucide-react";

interface ServiceSearchProps {
  value: string;
  onChange: (value: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
}

export function ServiceSearch({
  value,
  onChange,
  inputRef: providedInputRef,
}: ServiceSearchProps) {
  const inputId = useId();

  const localInputRef = useRef<HTMLInputElement>(null);

  const inputRef = providedInputRef ?? localInputRef;

  function handleClear() {
    onChange("");

    inputRef.current?.focus();
  }

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-primary"
      >
        Search services
      </label>

      <div className="relative">
        <Search
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-4
            top-1/2
            size-5
            -translate-y-1/2
            text-muted
          "
        />

        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by service or vehicle type..."
          autoComplete="off"
          className="
            min-h-12
            w-full
            rounded-xl
            border
            border-primary/30
            bg-background
            py-3
            pl-12
            pr-12
            text-base
            text-primary
            placeholder:text-muted
            transition-colors
            hover:border-primary
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-primary
            [&::-webkit-search-cancel-button]:hidden
          "
        />

        {value.length > 0 && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={handleClear}
            className="
              absolute
              right-1
              top-1/2
              flex
              size-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-lg
              text-muted
              transition-colors
              hover:bg-surface
              hover:text-primary
              focus-visible:outline-2
              focus-visible:outline-primary
            "
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
