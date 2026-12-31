"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import { useAppSelector, useAppStore } from "@/store/hooks";
import { selectAuthStatus } from "@/store/features/auth/auth.slice";
import { initializeSession } from "@/lib/auth/session-manager";

interface AuthGuardProps {
  children: ReactNode;
  mode: "protected" | "guest";
}

export function AuthGuard({ children, mode }: AuthGuardProps) {
  const router = useRouter();
  const store = useAppStore();
  const status = useAppSelector(selectAuthStatus);

  const shouldRedirect =
    (mode === "protected" && status === "unauthenticated") ||
    (mode === "guest" && status === "authenticated");

  useEffect(() => {
    if (mode === "protected" && status === "unauthenticated") {
      router.replace("/login");
    }

    if (mode === "guest" && status === "authenticated") {
      router.replace("/");
    }
  }, [mode, status, router]);

  if (status === "unavailable") {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-6">
        <h2 className="text-lg font-semibold">Unable to connect</h2>

        <p className="text-sm text-muted-foreground">
          We couldn&apos;t verify your session.
        </p>

        <button
          type="button"
          onClick={() => {
            void initializeSession(store);
          }}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          Try again
        </button>
      </div>
    );
  }

  if (status === "initializing" || shouldRedirect) {
    return (
      <div
        role="status"
        className="flex min-h-dvh items-center justify-center bg-background"
      >
        <LoaderCircle className="size-6 animate-spin text-primary" />
        <span className="sr-only">Loading session</span>
      </div>
    );
  }

  return <>{children}</>;
}
