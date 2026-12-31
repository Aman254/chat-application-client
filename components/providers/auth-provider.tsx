"use client";

import { useEffect, type ReactNode } from "react";

import { useAppStore } from "@/store/hooks";
import { initializeSession } from "@/lib/auth/session-manager";
import { setupAuthInterceptors } from "@/lib/api/auth-interceptors";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const store = useAppStore();

  useEffect(() => {
    const cleanup = setupAuthInterceptors(store);

    void initializeSession(store);

    return cleanup;
  }, [store]);

  return <>{children}</>;
}
