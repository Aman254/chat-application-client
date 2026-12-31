import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyEmailForm } from "@/components/auth/verify-email-form";

export const metadata: Metadata = {
  title: "Verify email | Chatlify",
  description: "Verify your email to complete registration.",
};

export const instant = false;

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Check your email"
      description="Enter the six-digit verification code to confirm your email address."
      sectionLabel="One last step"
      sectionCode="003"
      statusLabel="EMAIL VERIFICATION"
    >
      <VerifyEmailForm />
    </AuthShell>
  );
}
