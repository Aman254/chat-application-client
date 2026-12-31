import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyResetOtpForm } from "@/components/auth/verify-reset-otp-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Verify recovery code | Chatlify",
  description: "Verify your email to securely reset your Chatlify password.",
};

export default function VerifyResetOtpPage() {
  return (
    <AuthShell
      title="Check your email"
      description="Enter the six-digit recovery code sent to your email address."
      sectionLabel="Account recovery"
      sectionCode="005"
      statusLabel="RECOVERY VERIFICATION"
    >
      <VerifyResetOtpForm />
    </AuthShell>
  );
}
