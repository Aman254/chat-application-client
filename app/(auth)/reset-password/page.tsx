import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Reset password | Chatlify",
  description: "Create a new password for your Chatlify account.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Create a new password"
      description="Choose a strong password to secure your Chatlify account."
      sectionLabel="Account recovery"
      sectionCode="006"
      statusLabel="PASSWORD RESET"
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
