interface CrosshairProps {
  className?: string;
}

export function Crosshair({ className = "" }: CrosshairProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 size-[11px] -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-crosshair" />

      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-crosshair" />
    </span>
  );
}
