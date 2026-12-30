import { cn } from "../../lib/utils";

export type SegmentOption<T extends string> = {
  value: T;
  label: string;
  disabled?: boolean;
};

type Props<T extends string> = {
  value: T;
  onValueChange: (v: T) => void;
  options: SegmentOption<T>[];
  className?: string;
  size?: "sm" | "default";
};

export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  options,
  className,
  size = "default",
}: Props<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex w-full max-w-full rounded-lg bg-neutral-100 p-1",
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={opt.disabled}
            className={cn(
              "flex-1 rounded-md font-medium text-neutral-600 transition-colors",
              size === "sm" ? "px-2 py-1.5 text-xs" : "px-3 py-2 text-sm",
              active && "bg-white text-neutral-950 shadow-sm",
              !active && "hover:text-neutral-900",
              opt.disabled && "pointer-events-none opacity-40"
            )}
            onClick={() => onValueChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}