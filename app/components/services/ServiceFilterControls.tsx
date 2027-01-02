import { useId, useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

import { FilterSelect } from "./FilterSelect";

import { Button } from "@/app/components/ui/Button";

import type {
  ServiceCategory,
  VehicleType,
} from "@/app/lib/data/types/Service";

interface ServiceFilterControlsProps<TAvailability extends string> {
  categories: readonly ServiceCategory[];
  vehicles: readonly VehicleType[];
  availabilities: readonly TAvailability[];

  category: ServiceCategory | undefined;
  vehicle: VehicleType | undefined;
  availability: TAvailability | undefined;

  activeFilterCount: number;

  onCategoryChange: (value: ServiceCategory | undefined) => void;

  onVehicleChange: (value: VehicleType | undefined) => void;

  onAvailabilityChange: (value: TAvailability | undefined) => void;

  onReset: () => void;
}

export function ServiceFilterControls<TAvailability extends string>({
  categories,
  vehicles,
  availabilities,
  category,
  vehicle,
  availability,
  activeFilterCount,
  onCategoryChange,
  onVehicleChange,
  onAvailabilityChange,
  onReset,
}: ServiceFilterControlsProps<TAvailability>) {
  const [isOpen, setIsOpen] = useState(false);

  const panelId = useId();

  return (
    <aside aria-label="Service filters" className="self-start space-y-4">
      {/* Mobile filter toggle */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label="Filters"
        aria-describedby={`${panelId}-count`}
        onClick={() => setIsOpen((previous) => !previous)}
        className="
          flex
          min-h-12
          w-full
          items-center
          justify-between
          rounded-xl
          border
          border-primary/20
          bg-background
          px-4
          py-3
          font-semibold
          text-primary
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-primary
          lg:hidden
        "
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal size={20} aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span
              aria-hidden="true"
              className="
        inline-flex
        size-6
        items-center
        justify-center
        rounded-full
        bg-accent
        text-xs
        font-bold
        text-on-accent
      "
            >
              {activeFilterCount}
            </span>
          )}
          <span id={`${panelId}-count`} className="sr-only">
            {activeFilterCount} active dropdown{" "}
            {activeFilterCount === 1 ? "filter" : "filters"}
          </span>
        </span>

        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`motion-safe:transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Shared desktop and mobile filter panel */}
      <div
        id={panelId}
        className={`
          ${isOpen ? "block" : "hidden"}
          lg:block
          space-y-6
          rounded-2xl
          border
          border-primary/10
          bg-background
          p-5
          shadow-sm
        `}
      >
        <h2 className="font-heading text-xl font-bold text-primary">
          Filter services
        </h2>

        <FilterSelect
          id={`${panelId}-category`}
          label="Category"
          options={categories}
          value={category}
          allLabel="All categories"
          onChange={onCategoryChange}
        />

        <FilterSelect
          id={`${panelId}-vehicle`}
          label="Vehicle type"
          options={vehicles}
          value={vehicle}
          allLabel="All vehicles"
          onChange={onVehicleChange}
        />

        <FilterSelect
          id={`${panelId}-availability`}
          label="Availability"
          options={availabilities}
          value={availability}
          allLabel="Any availability"
          onChange={onAvailabilityChange}
        />

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onReset}
        >
          Reset filters
        </Button>
      </div>
    </aside>
  );
}
