"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Clock3, Mail } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";
import { FormError } from "@/components/ui/form-error";

import { usePasswordRecovery } from "@/components/providers/password-recovery-provider";

import { otpSchema, type OtpFormValues } from "@/lib/validations/auth.schema";

import { authApi } from "@/lib/api/auth.api";
import { getApiError, getApiErrorMessage } from "@/lib/api/api-error";

import { useCountdown } from "@/hooks/use-countdown";

export function VerifyResetOtpForm() {
  const router = useRouter();

  const { email, otpDetails, resetDetails, updateOtpDetails, setResetToken } =
    usePasswordRecovery();

  const [isResending, setIsResending] = useState(false);
  const [requiresNewOtp, setRequiresNewOtp] = useState(false);

  const requestInProgress = useRef(false);

  const expiry = useCountdown(otpDetails?.expiresAt ?? null);

  const resend = useCountdown(otpDetails?.resendAvailableAt ?? null);

  const {
    control,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    if (!email || !otpDetails) {
      router.replace("/forgot-password");
      return;
    }

    if (resetDetails) {
      router.replace("/reset-password");
    }
  }, [email, otpDetails, resetDetails, router]);

  const isBusy = isSubmitting || isResending;

  const needsNewCode = requiresNewOtp || (expiry.isReady && expiry.isExpired);

  async function verifyOtp(values: OtpFormValues) {
    if (
      !email ||
      !otpDetails ||
      resetDetails ||
      requiresNewOtp ||
      requestInProgress.current
    ) {
      return;
    }

    if (Date.now() >= otpDetails.expiresAt) {
      setRequiresNewOtp(true);

      setError("otp", {
        message: "Verification code expired.",
      });

      return;
    }

    requestInProgress.current = true;
    clearErrors("root");

    try {
      const response = await authApi.verifyPasswordResetOtp({
        email,
        otp: values.otp,
      });

      setResetToken(response.resetToken, response.expiresIn);

      reset();

      toast.success(response.message);

      router.replace("/reset-password");
    } catch (error) {
      const apiError = getApiError(error);

      if (apiError?.code === "INVALID_OTP") {
        setError("otp", {
          message: apiError.message,
        });

        return;
      }

      if (apiError?.code === "OTP_EXPIRED") {
        setRequiresNewOtp(true);

        setError("otp", {
          message: apiError.message,
        });

        return;
      }

      setError("root", {
        message: getApiErrorMessage(error),
      });
    } finally {
      requestInProgress.current = false;
    }
  }

  async function handleOtpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (requestInProgress.current) return;

    await handleSubmit(verifyOtp)(event);
  }

  async function handleResend() {
    if (
      !email ||
      !otpDetails ||
      resetDetails ||
      !resend.isReady ||
      requestInProgress.current
    ) {
      return;
    }

    if (Date.now() < otpDetails.resendAvailableAt) {
      return;
    }

    requestInProgress.current = true;
    setIsResending(true);
    clearErrors();

    try {
      const response = await authApi.forgotPassword({
        email,
      });

      updateOtpDetails(response.expiresIn, response.resendAfter);

      setRequiresNewOtp(false);
      reset();

      toast.success(response.message);
    } catch (error) {
      setError("root", {
        message: getApiErrorMessage(error),
      });
    } finally {
      requestInProgress.current = false;
      setIsResending(false);
    }
  }

  if (!email || !otpDetails || resetDetails) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 rounded-md border border-border bg-muted p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
          <Mail size={19} strokeWidth={1.7} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            Recovery email address
          </p>

          <p className="mt-1 break-all text-sm font-semibold">{email}</p>
        </div>
      </div>

      <FormError message={errors.root?.message} />

      <form noValidate onSubmit={handleOtpSubmit} className="space-y-5">
        <Controller
          name="otp"
          control={control}
          render={({ field }) => (
            <OtpInput
              value={field.value}
              onChange={field.onChange}
              disabled={isBusy || needsNewCode}
              error={errors.otp?.message}
            />
          )}
        />

        <div className="flex items-center justify-between gap-3">
          <div
            className={`flex items-center gap-1.5 text-xs ${
              needsNewCode ? "text-danger" : "text-muted-foreground"
            }`}
          >
            <Clock3 size={14} />

            {needsNewCode
              ? "Request a new code"
              : !expiry.isReady
                ? "Checking expiry..."
                : `Expires in ${expiry.formatted}`}
          </div>

          <button
            type="button"
            disabled={isBusy || !resend.isReady || !resend.isExpired}
            onClick={handleResend}
            className="text-xs font-semibold text-primary hover:underline disabled:text-muted-foreground disabled:no-underline"
          >
            {isResending
              ? "Sending..."
              : !resend.isReady
                ? "Resend code"
                : resend.isExpired
                  ? "Resend code"
                  : `Resend in ${resend.formatted}`}
          </button>
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
          loadingText="Verifying recovery code..."
          disabled={isResending || !expiry.isReady || needsNewCode}
        >
          Verify and continue
          <ArrowRight
            size={18}
            className="absolute right-4 transition-transform group-hover:translate-x-1"
          />
        </Button>
      </form>
    </div>
  );
}
