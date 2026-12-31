import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in | Chatlify",
  description: "Sign in to your Chatlify account.",
};

export const instant = false;

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Good conversations are just a sign-in away."
      sectionLabel="Your space to connect"
      sectionCode="001"
      statusLabel="AUTHENTICATION"
      headerAction={
        <Link
          href="/signup"
          className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          Create account
        </Link>
      }
      footer={
        <p>
          New to Chatlify?{" "}
          <Link
            href="/signup"
            className="font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
