"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, LogOut } from "lucide-react";
import { toast } from "sonner";

import { useAppStore } from "@/store/hooks";
import { logoutUser } from "@/lib/auth/session-manager";

export function LogoutButton() {
  const router = useRouter();
  const store = useAppStore();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logoutUser(store);

      toast.success("Signed out successfully.");
      router.replace("/login");
    } catch {
      toast.error(
        "Local session cleared, but server logout could not be confirmed.",
      );

      router.replace("/login");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="inline-flex h-10 items-center justify-center gap-2 border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
    >
      {isLoggingOut ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        <LogOut className="size-4" />
      )}

      {isLoggingOut ? "Signing out..." : "Logout"}
    </button>
  );
}
