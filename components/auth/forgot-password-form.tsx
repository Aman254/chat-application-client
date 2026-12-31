"use client";

import { type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";

import { usePasswordRecovery } from "@/components/providers/password-recovery-provider";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/validations/auth.schema";

import { authApi } from "@/lib/api/auth.api";
import { getApiErrorMessage } from "@/lib/api/api-error";

export function ForgotPasswordForm() {
  const router = useRouter();

  const { startRecovery } = usePasswordRecovery();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    clearErrors("root");

    const email = values.email.trim().toLowerCase();

    try {
      const response = await authApi.forgotPassword({
        email,
      });

      startRecovery(email, response.expiresIn, response.resendAfter);

      toast.success(response.message);

      router.push("/forgot-password/verify");
    } catch (error) {
      setError("root", {
        message: getApiErrorMessage(error),
      });
    }
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await handleSubmit(onSubmit)(event);
  }

  return (
    <form noValidate onSubmit={handleFormSubmit} className="space-y-5">
      <FormError message={errors.root?.message} />

      <Input
        {...register("email")}
        label="Email address"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        icon={<Mail size={18} />}
        error={errors.email?.message}
        disabled={isSubmitting}
      />

      <Button
        type="submit"
        loading={isSubmitting}
        loadingText="Sending recovery code..."
      >
        Send recovery code
        <ArrowRight
          size={18}
          className="absolute right-4 transition-transform group-hover:translate-x-1"
        />
      </Button>

      <p className="text-xs leading-relaxed text-muted-foreground">
        If an eligible account exists with this email address, we&apos;ll send a
        six-digit verification code to reset your password.
      </p>
    </form>
  );
}
