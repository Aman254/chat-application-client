import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: "primary" | "outline" | "ghost";
  loading?: boolean;
  loadingText?: string;
}

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  outline: "border border-border bg-card text-foreground hover:bg-muted",
  ghost: "bg-transparent text-primary hover:bg-primary-soft",
};

export function Button({
  children,
  variant = "primary",
  loading = false,
  loadingText,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`group relative flex h-12 w-full items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors disabled:opacity-60 ${variants[variant]} ${className}`}
    >
      {loading ? (
        <>
          <LoaderCircle size={17} className="animate-spin" />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
