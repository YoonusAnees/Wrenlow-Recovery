interface FilterSelectProps<T extends string> {
  id: string;
  label: string;
  options: readonly T[];
  value?: T;
  allLabel: string;
  onChange: (value: T | undefined) => void;
}

export function FilterSelect<T extends string>({
  id,
  label,
  options,
  value,
  allLabel,
  onChange,
}: FilterSelectProps<T>) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-primary">
        {label}
      </label>

      <select
        id={id}
        value={value ?? ""}
        onChange={(event) => {
          const selectedValue = options.find(
            (option) => option === event.target.value,
          );

          onChange(selectedValue);
        }}
        className="
          min-h-11
          w-full
          rounded-lg
          border
          border-primary/30
          bg-background
          px-3
          py-2
          text-sm
          text-primary
          transition-colors
          hover:border-primary
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-primary
        "
      >
        <option value="">{allLabel}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
