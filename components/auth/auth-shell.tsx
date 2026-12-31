import type { ReactNode } from "react";

import { SiteLogo } from "@/components/shared/site-logo";
import { Crosshair } from "../shared/crosschair";

interface AuthShellProps {
  children: ReactNode;
  title: string;
  description: string;
  sectionLabel?: string;
  sectionCode?: string;
  statusLabel?: string;
  headerAction?: ReactNode;
  footer?: ReactNode;
}

function GuideIntersections({ position }: { position: "top" | "bottom" }) {
  const positionClass = position === "top" ? "top-0" : "top-full";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[520px] -translate-x-1/2 md:block"
    >
      <Crosshair className={`${positionClass} left-0`} />
      <Crosshair className={`${positionClass} left-full`} />
    </div>
  );
}

export function AuthShell({
  children,
  title,
  description,
  sectionLabel = "Your space to connect",
  sectionCode = "001",
  statusLabel = "AUTHENTICATION",
  headerAction,
  footer,
}: AuthShellProps) {
  return (
    <main className="relative flex min-h-dvh flex-col bg-background text-foreground">
      {/* Vertical guides */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[520px] -translate-x-1/2 border-x border-guide-line md:block"
      />

      {/* Header */}

      <header className="relative flex h-[72px] shrink-0 items-center justify-between border-b border-guide-line px-5 sm:px-8">
        <SiteLogo />

        {headerAction && (
          <div className="flex items-center gap-2 text-sm">{headerAction}</div>
        )}

        <GuideIntersections position="bottom" />
      </header>

      {/* Top annotation strip */}

      <div className="relative hidden h-14 shrink-0 items-center justify-between border-b border-guide-line px-8 lg:flex">
        <span className="font-mono text-[10px] tracking-widest text-annotation">
          CL / {sectionCode}
        </span>

        <div className="flex items-center gap-2.5">
          <span className="relative size-1.5 rounded-full bg-success">
            <span className="absolute -inset-[3px] rounded-full border border-success/30" />
          </span>

          <span className="text-[10px] font-medium tracking-[1.5px] text-annotation">
            {statusLabel}
          </span>
        </div>

        <GuideIntersections position="bottom" />
      </div>

      {/* Main content */}

      <section className="relative flex flex-1 items-center justify-center px-6 py-12 sm:px-8">
        <div className="relative z-10 w-full max-w-[400px]">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="size-1.5 shrink-0 bg-primary" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-primary">
              {sectionLabel}
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-[38px] leading-[1.1] font-black tracking-[-1.8px] sm:text-[44px]">
              {title}
              <span className="text-primary">.</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          {children}

          {footer && (
            <div className="mt-7 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </section>

      {/* Bottom annotation strip */}

      <div className="relative hidden h-14 shrink-0 items-center justify-between border-t border-guide-line px-8 lg:flex">
        <span className="font-mono text-[10px] tracking-wider text-annotation">
          {sectionCode} — AUTHENTICATION
        </span>

        <span className="text-[11px] text-annotation">
          Made for conversations.
        </span>

        <GuideIntersections position="top" />
      </div>

      {/* Footer */}

      <footer className="relative flex min-h-16 shrink-0 items-center justify-between gap-4 border-t border-guide-line px-5 sm:px-8">
        <span className="text-[11px] text-muted-foreground">
          © 2026 Chatlify
        </span>

        <span className="hidden text-[10px] font-medium uppercase tracking-[2px] text-annotation lg:block">
          A little more connected.
        </span>

        <span className="font-mono text-[10px] tracking-wider text-annotation">
          EST. 2026
        </span>

        <GuideIntersections position="top" />
      </footer>
    </main>
  );
}
