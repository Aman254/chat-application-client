"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  MessageCircle,
  Sparkles,
  Heart,
  UserRound,
  Check,
} from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <main className="grid min-h-dvh bg-card lg:grid-cols-2">
      {/* Left panel */}
      <section className="flex min-h-dvh flex-col px-6 py-7 sm:px-12 lg:px-16">
        {/* Logo */}
        <Link href="/" className="flex w-fit items-center gap-3">
          <div className="relative flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <MessageCircle size={25} strokeWidth={2.5} />
            <Sparkles size={12} className="absolute right-1 top-1" />
          </div>

          <span className="text-3xl font-black tracking-[-1.5px]">
            chatlify<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Form */}
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[420px]">
            <div className="mb-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
                <Sparkles size={13} />
                Your story starts here
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tight">
                Let&apos;s get
                <br />
                connected<span className="text-primary">.</span>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Good conversations start with a hello. Create your free Chatlify
                account.
              </p>
            </div>

            <form
              className="space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              {/* Name fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    First name
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary px-3.5 focus-within:border-primary">
                    <UserRound
                      size={17}
                      className="shrink-0 text-muted-foreground"
                    />

                    <input
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      placeholder="Aman"
                      required
                      className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Last name
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary px-3.5 focus-within:border-primary">
                    <UserRound
                      size={17}
                      className="shrink-0 text-muted-foreground"
                    />

                    <input
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      placeholder="Mishra"
                      required
                      className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary px-4 focus-within:border-primary">
                  <Mail size={18} className="text-muted-foreground" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary px-4 focus-within:border-primary">
                  <LockKeyhole size={18} className="text-muted-foreground" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    required
                    className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold"
                >
                  Confirm password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary px-4 focus-within:border-primary">
                  <LockKeyhole size={18} className="text-muted-foreground" />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    required
                    className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />

                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Email verification note */}
              <div className="flex items-start gap-3 rounded-xl bg-primary-soft p-3.5">
                <Mail size={17} className="mt-0.5 shrink-0 text-primary" />

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Email verification will be required to activate your account.
                </p>
              </div>

              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-all hover:bg-primary-hover active:scale-[0.98]"
              >
                Create my account
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            <div className="my-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />

              <span className="text-xs text-muted-foreground">
                or sign up with
              </span>

              <div className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              disabled
              title="Google authentication coming soon"
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border text-sm font-semibold hover:bg-secondary disabled:cursor-not-allowed"
            >
              <span className="text-xl font-black text-primary">G</span>
              Continue with Google
            </button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already a member?{" "}
              <Link
                href="/login"
                className="font-bold text-primary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Chatlify</span>

          <span className="flex items-center gap-1.5">
            Made for connection
            <Heart size={13} className="text-primary" />
          </span>
        </footer>
      </section>

      {/* Right decorative panel */}
      <section className="relative m-3 hidden overflow-hidden rounded-[32px] bg-primary-soft lg:flex lg:flex-col lg:items-center lg:justify-center">
        <div className="absolute inset-0 opacity-50 chat-pattern" />

        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-avatar-purple opacity-60" />

        <div className="absolute -bottom-24 -left-24 size-80 rounded-full bg-avatar-pink opacity-50" />

        {/* Floating avatars */}
        <div className="relative flex h-[340px] w-full max-w-[420px] items-center justify-center">
          <div className="absolute size-[290px] rounded-full border border-primary/10" />
          <div className="absolute size-[230px] rounded-full border border-primary/20" />
          <div className="absolute size-[170px] rounded-full bg-primary/10" />

          <div className="relative flex size-28 rotate-6 items-center justify-center rounded-[36px] bg-primary text-primary-foreground shadow-panel">
            <MessageCircle size={57} strokeWidth={2.5} />

            <Sparkles size={22} className="absolute right-3 top-3" />
          </div>

          <div className="absolute left-16 top-8 flex size-20 -rotate-12 items-center justify-center rounded-[26px] border-4 border-card bg-avatar-peach text-lg font-black shadow-panel">
            AM
            <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full border-2 border-card bg-success text-primary-foreground">
              <Check size={12} />
            </span>
          </div>

          <div className="absolute right-12 top-12 flex size-20 rotate-12 items-center justify-center rounded-[26px] border-4 border-card bg-avatar-green text-lg font-black shadow-panel">
            RS
          </div>

          <div className="absolute bottom-10 left-10 flex size-20 -rotate-6 items-center justify-center rounded-[26px] border-4 border-card bg-avatar-blue text-lg font-black shadow-panel">
            SM
          </div>

          <div className="absolute bottom-8 right-10 flex size-20 rotate-12 items-center justify-center rounded-[26px] border-4 border-card bg-avatar-pink text-lg font-black shadow-panel">
            NP
          </div>

          <div className="absolute left-5 top-36 text-3xl">✨</div>

          <div className="absolute right-4 top-40 text-3xl">💜</div>
        </div>

        <div className="relative px-10 pb-10 text-center">
          <h2 className="text-4xl font-black leading-tight tracking-tight xl:text-5xl">
            Your people.
            <br />
            <span className="text-primary">Your conversations.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            From a quick hello to those endless late-night conversations. Make
            every moment count.
          </p>

          <div className="mt-8 flex justify-center gap-2">
            <span className="size-2 rounded-full bg-primary/20" />
            <span className="h-2 w-7 rounded-full bg-primary" />
            <span className="size-2 rounded-full bg-primary/20" />
          </div>
        </div>

        <div className="absolute bottom-6 text-[10px] font-bold uppercase tracking-[3px] text-primary/60">
          Make every hello count.
        </div>
      </section>
    </main>
  );
}
