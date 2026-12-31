import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create account | Chatlify",
  description: "Create your Chatlify account.",
};

export const instant = false;

export default function SignupPage() {
  return (
    <AuthShell
      title="Get connected"
      description="A new conversation starts here. Create your account."
      sectionLabel="Your story starts here"
      sectionCode="002"
      statusLabel="NEW CONNECTION"
      headerAction={
        <>
          <span className="hidden text-muted-foreground lg:inline">
            Already a member?
          </span>

          <Link
            href="/login"
            className="flex items-center gap-1.5 font-semibold text-primary hover:text-primary-hover"
          >
            Sign in
            <ArrowUpRight size={15} />
          </Link>
        </>
      }
      footer={
        <p>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
