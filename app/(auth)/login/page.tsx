"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MessageCircle,
} from "lucide-react";

/* =========================================================
   CROSSHAIR
   ========================================================= */

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 size-[11px]
        -translate-x-1/2 -translate-y-1/2
        before:absolute before:top-1/2 before:left-0
        before:h-px before:w-full
        before:-translate-y-1/2 before:bg-crosshair
        before:content-['']
        after:absolute after:top-0 after:left-1/2
        after:h-full after:w-px
        after:-translate-x-1/2 after:bg-crosshair
        after:content-['']
        ${className}`}
    />
  );
}

/* =========================================================
   LOGIN PAGE
   ========================================================= */

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="relative flex min-h-dvh flex-col bg-background text-foreground">
      {/* ================================================
          FULL-HEIGHT VERTICAL GUIDES
          ================================================ */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-[520px] -translate-x-1/2 border-x border-guide-line md:block"
      />

      {/* ================================================
          HEADER
          ================================================ */}

      <header className="relative z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-guide-line px-5 sm:px-8">
        {/* Brand */}

        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <MessageCircle size={21} strokeWidth={2.2} />
          </div>

          <span className="text-2xl font-black tracking-[-1.5px]">
            chatlify
            <span className="text-primary">.</span>
          </span>
        </Link>

        {/* Header navigation */}

        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-muted-foreground lg:inline">
            New to Chatlify?
          </span>

          <Link
            href="/signup"
            className="group flex items-center gap-1.5 font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            Create account
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Header intersections */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[520px] -translate-x-1/2 md:block"
        >
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />
        </div>
      </header>

      {/* ================================================
          TOP TECHNICAL ANNOTATION STRIP
          ================================================ */}

      <div className="relative hidden h-14 shrink-0 items-center justify-between border-b border-guide-line px-8 lg:flex">
        <span className="font-mono text-[10px] tracking-widest text-annotation">
          CL / 001
        </span>

        <div className="flex items-center gap-2.5">
          <span className="relative size-1.5 rounded-full bg-success">
            <span className="absolute -inset-[3px] rounded-full border border-success/30" />
          </span>

          <span className="text-[10px] font-medium tracking-[1.5px] text-annotation">
            HELLO, AGAIN.
          </span>
        </div>

        {/* Intersections */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[520px] -translate-x-1/2"
        >
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />
        </div>
      </div>

      {/* ================================================
          CENTERED AUTHENTICATION AREA
          ================================================ */}

      <section className="relative flex flex-1 items-center justify-center px-6 py-12 sm:px-8 lg:py-14">
        {/* Form container */}

        <div className="relative z-20 w-full max-w-[400px] motion-safe:animate-fade-in">
          {/* Section identifier */}

          <div className="mb-5 flex items-center gap-2.5">
            <span className="size-1.5 shrink-0 bg-primary" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-primary">
              Your space to connect
            </span>
          </div>

          {/* Heading */}

          <div className="mb-9">
            <h1 className="text-[38px] leading-[1.1] font-black tracking-[-1.8px] sm:text-[44px]">
              Welcome back
              <span className="text-primary">.</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Pick up right where you left off.
            </p>
          </div>

          {/* ============================================
              LOGIN FORM
              ============================================ */}

          <form
            className="space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            {/* Email address */}

            <div>
              <label
                htmlFor="email"
                className="mb-2.5 block text-[13px] font-semibold"
              >
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-md border border-border bg-card px-3.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                <Mail
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-muted-foreground"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-12 w-full min-w-0 bg-transparent text-sm outline-none focus-visible:outline-none"
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label htmlFor="password" className="text-[13px] font-semibold">
                  Password
                </label>

                <button
                  type="button"
                  disabled
                  title="Password recovery coming soon"
                  className="text-xs font-medium text-primary"
                >
                  Forgot password?
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-md border border-border bg-card px-3.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                <LockKeyhole
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-muted-foreground"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="h-12 w-full min-w-0 bg-transparent text-sm outline-none focus-visible:outline-none"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.7} />
                  ) : (
                    <Eye size={18} strokeWidth={1.7} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit button */}

            <button
              type="submit"
              className="group relative mt-2 flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Sign in
              <ArrowRight
                size={18}
                className="absolute right-4 transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* ============================================
              GOOGLE AUTHENTICATION
              ============================================ */}

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />

            <span className="text-[10px] font-medium uppercase tracking-[1.5px] text-annotation">
              or continue with
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            disabled
            title="Google authentication coming soon"
            className="flex h-12 w-full items-center justify-center gap-3 rounded-md border border-border bg-card text-sm font-medium transition-colors"
          >
            <span className="text-lg font-black text-primary">G</span>
            Continue with Google
          </button>

          {/* Signup navigation */}

          <p className="mt-7 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-primary hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </section>

      {/* ================================================
          BOTTOM TECHNICAL ANNOTATION STRIP
          ================================================ */}

      <div className="relative hidden h-14 shrink-0 items-center justify-between border-t border-guide-line px-8 lg:flex">
        <span className="font-mono text-[10px] tracking-wider text-annotation">
          01 — AUTHENTICATION
        </span>

        <span className="text-[11px] text-annotation">
          Made for conversations.
        </span>

        {/* Intersections */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[520px] -translate-x-1/2"
        >
          <Crosshair className="top-0 left-0" />
          <Crosshair className="top-0 left-full" />
        </div>
      </div>

      {/* ================================================
          FOOTER
          ================================================ */}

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

        {/* Footer intersections */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[520px] -translate-x-1/2 md:block"
        >
          <Crosshair className="top-0 left-0" />
          <Crosshair className="top-0 left-full" />
        </div>
      </footer>
    </main>
  );
}
