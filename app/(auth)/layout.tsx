import type { ReactNode } from "react";

import { AuthGuard } from "@/components/auth/auth-guard";
import { RegistrationProvider } from "@/components/providers/registration-provider";
import { PasswordRecoveryProvider } from "@/components/providers/password-recovery-provider";

export const instant = false;

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard mode="guest">
      <RegistrationProvider>
        <PasswordRecoveryProvider>{children}</PasswordRecoveryProvider>
      </RegistrationProvider>
    </AuthGuard>
  );
}
