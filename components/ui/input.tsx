import type { ComponentProps, ReactNode } from "react";

interface InputProps extends ComponentProps<"input"> {
  label: string;
  icon?: ReactNode;
  error?: string;
  endAdornment?: ReactNode;
}

export function Input({
  label,
  icon,
  error,
  endAdornment,
  id,
  name,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? name;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-2.5 block text-[13px] font-semibold"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-3 rounded-md border bg-card px-3.5 transition-colors focus-within:ring-2 ${
          error
            ? "border-danger focus-within:ring-danger/10"
            : "border-border focus-within:border-primary focus-within:ring-primary/10"
        }`}
      >
        {icon && <span className="shrink-0 text-muted-foreground">{icon}</span>}

        <input
          {...props}
          id={inputId}
          name={name}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`h-12 w-full min-w-0 bg-transparent text-sm outline-none focus-visible:outline-none disabled:opacity-50 ${className}`}
        />

        {endAdornment}
      </div>

      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
