import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Forgot password | Chatlify",
  description: "Recover access to your Chatlify account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot your password?"
      description="Enter your registered email address to recover access to your account."
      sectionLabel="Account recovery"
      sectionCode="004"
      statusLabel="PASSWORD RECOVERY"
      headerAction={
        <Link
          href="/login"
          className="text-sm font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      }
      footer={
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
