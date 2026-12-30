import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function FormSection({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(className)}>
      <h3 className="mb-2 px-0.5 text-sm font-semibold text-neutral-900">{title}</h3>
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        {children}
      </div>
    </section>
  );
}

export function FormSettingRow({
  label,
  hint,
  children,
  className,
  controlClassName,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
  controlClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 border-b border-neutral-100 px-4 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-neutral-900">{label}</p>
        {hint ? <p className="mt-0.5 text-xs text-neutral-500">{hint}</p> : null}
      </div>
      <div className={cn("w-full sm:w-auto sm:min-w-[8.5rem] sm:max-w-[14rem]", controlClassName)}>
        {children}
      </div>
    </div>
  );
}

export function SwitchRow({
  label,
  hint,
  checked,
  onCheckedChange,
  disabled,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <FormSettingRow label={label} hint={hint} controlClassName="sm:max-w-none sm:min-w-0">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative ml-auto inline-flex h-7 w-12 shrink-0 rounded-full transition-colors sm:ml-0",
          checked ? "bg-neutral-900" : "bg-neutral-200",
          disabled && "opacity-50"
        )}
      >
        <span
          className={cn(
            "pointer-events-none absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
    </FormSettingRow>
  );
}