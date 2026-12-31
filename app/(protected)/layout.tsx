import type { ReactNode } from "react";

import { AuthGuard } from "@/components/auth/auth-guard";

export const instant = false;

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <AuthGuard mode="protected">{children}</AuthGuard>;
}
