"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Clock3, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { FormError } from "@/components/ui/form-error";

import { usePasswordRecovery } from "@/components/providers/password-recovery-provider";

import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/lib/validations/auth.schema";

import { authApi } from "@/lib/api/auth.api";
import { getApiError, getApiErrorMessage } from "@/lib/api/api-error";

import { useCountdown } from "@/hooks/use-countdown";

import { useAppStore } from "@/store/hooks";
import { invalidateSession } from "@/lib/auth/session-manager";

export function ResetPasswordForm() {
  const router = useRouter();
  const store = useAppStore();

  const { email, resetDetails, clearRecovery } = usePasswordRecovery();

  const [isCompleted, setIsCompleted] = useState(false);
  const [isTokenInvalid, setIsTokenInvalid] = useState(false);

  const requestInProgress = useRef(false);

  const expiry = useCountdown(resetDetails?.expiresAt ?? null);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (!isCompleted && (!email || !resetDetails)) {
      router.replace("/forgot-password");
    }
  }, [email, resetDetails, isCompleted, router]);

  const tokenExpired = isTokenInvalid || (expiry.isReady && expiry.isExpired);

  async function onSubmit(values: ResetPasswordFormValues) {
    if (
      !email ||
      !resetDetails ||
      isTokenInvalid ||
      requestInProgress.current
    ) {
      return;
    }

    if (Date.now() >= resetDetails.expiresAt) {
      setIsTokenInvalid(true);
      return;
    }

    requestInProgress.current = true;
    clearErrors("root");

    try {
      const response = await authApi.resetPassword({
        email,
        resetToken: resetDetails.token,
        newPassword: values.newPassword,
      });

      setIsCompleted(true);

      reset();
      clearRecovery();
      invalidateSession(store);

      toast.success(response.message);

      router.replace("/login");
    } catch (error) {
      const apiError = getApiError(error);

      if (
        apiError?.code === "INVALID_RESET_TOKEN" ||
        apiError?.code === "RESET_TOKEN_EXPIRED"
      ) {
        setIsTokenInvalid(true);
        return;
      }

      setError("root", {
        message: getApiErrorMessage(error),
      });
    } finally {
      requestInProgress.current = false;
    }
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (requestInProgress.current) return;

    await handleSubmit(onSubmit)(event);
  }

  function handleRestartRecovery() {
    if (requestInProgress.current) return;

    reset();
    clearRecovery();

    router.replace("/forgot-password");
  }

  if (isCompleted) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 border border-border bg-muted p-4"
      >
        <CheckCircle2 size={22} className="shrink-0 text-success" />

        <div>
          <p className="text-sm font-semibold">Password reset successfully</p>

          <p className="mt-1 text-xs text-muted-foreground">
            Redirecting you to sign in.
          </p>
        </div>
      </div>
    );
  }

  if (!email || !resetDetails) {
    return null;
  }

  if (tokenExpired && !isSubmitting) {
    return (
      <div className="space-y-5">
        <FormError message="Your password reset session is invalid or expired. Please restart password recovery." />

        <Button type="button" onClick={handleRestartRecovery}>
          Restart password recovery
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleFormSubmit} className="space-y-5">
      <FormError message={errors.root?.message} />

      <PasswordInput
        {...register("newPassword")}
        label="New password"
        placeholder="Enter your new password"
        autoComplete="new-password"
        error={errors.newPassword?.message}
        disabled={isSubmitting}
      />

      <PasswordInput
        {...register("confirmPassword")}
        label="Confirm password"
        placeholder="Confirm your new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
      />

      <p className="text-xs leading-relaxed text-muted-foreground">
        Your password must contain between 15 and 128 characters.
      </p>

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock3 size={14} />

        {expiry.isReady
          ? `Recovery session expires in ${expiry.formatted}`
          : "Checking recovery session..."}
      </div>

      <Button
        type="submit"
        loading={isSubmitting}
        loadingText="Resetting password..."
        disabled={!expiry.isReady || tokenExpired}
      >
        Reset password
        <ArrowRight
          size={18}
          className="absolute right-4 transition-transform group-hover:translate-x-1"
        />
      </Button>
    </form>
  );
}
