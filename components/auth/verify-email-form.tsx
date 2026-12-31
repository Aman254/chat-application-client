"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Clock3,
  Mail,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";
import { FormError } from "@/components/ui/form-error";

import { useRegistration } from "@/components/providers/registration-provider";

import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";

import {
  selectRegistrationDetails,
  selectRegistrationOtpDetails,
  setRegistrationOtpDetails,
  clearRegistrationDetails,
} from "@/store/features/registration/registration.slice";

import { otpSchema, type OtpFormValues } from "@/lib/validations/auth.schema";

import { authApi } from "@/lib/api/auth.api";
import { getApiError, getApiErrorMessage } from "@/lib/api/api-error";

import { loginUser } from "@/lib/auth/session-manager";
import { createOtpTiming } from "@/lib/auth/otp-timing";
import { useCountdown } from "@/hooks/use-countdown";

interface VerifiedRegistration {
  token: string;
  expiresAt: number;
}

export function VerifyEmailForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const store = useAppStore();

  const details = useAppSelector(selectRegistrationDetails);
  const otpDetails = useAppSelector(selectRegistrationOtpDetails);

  const { password, clearPassword } = useRegistration();

  const [isResending, setIsResending] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [requiresNewOtp, setRequiresNewOtp] = useState(false);

  const [verifiedRegistration, setVerifiedRegistration] =
    useState<VerifiedRegistration | null>(null);

  const requestInProgress = useRef(false);

  const expiry = useCountdown(otpDetails?.expiresAt ?? null);

  const resend = useCountdown(otpDetails?.resendAvailableAt ?? null);

  const tokenExpiry = useCountdown(verifiedRegistration?.expiresAt ?? null);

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

  const hasRegistrationData = Boolean(details && otpDetails && password);

  useEffect(() => {
    if (!hasRegistrationData && !isCompleted) {
      router.replace("/signup");
    }
  }, [hasRegistrationData, isCompleted, router]);

  const isBusy = isSubmitting || isResending || isRegistering;

  const tokenIsValid =
    verifiedRegistration !== null &&
    tokenExpiry.isReady &&
    !tokenExpiry.isExpired;

  const tokenHasExpired =
    verifiedRegistration !== null &&
    tokenExpiry.isReady &&
    tokenExpiry.isExpired;

  const needsNewCode =
    requiresNewOtp || tokenHasExpired || (expiry.isReady && expiry.isExpired);

  // Complete registration and automatically sign in

  async function completeRegistration(otp?: string) {
    if (!details || !otpDetails || !password || requestInProgress.current) {
      return;
    }

    requestInProgress.current = true;
    setIsRegistering(true);
    clearErrors("root");

    try {
      let registrationToken = verifiedRegistration?.token;

      if (
        verifiedRegistration &&
        Date.now() >= verifiedRegistration.expiresAt
      ) {
        setVerifiedRegistration(null);
        setRequiresNewOtp(true);
        reset();

        setError("root", {
          message: "Registration token expired. Please request a new code.",
        });

        return;
      }

      // Verify OTP if a registration token is not available

      if (!registrationToken) {
        if (!otp || requiresNewOtp) return;

        if (Date.now() >= otpDetails.expiresAt) {
          setRequiresNewOtp(true);

          setError("otp", {
            message: "Verification code expired.",
          });

          return;
        }

        const verification = await authApi.verifyRegistrationOtp({
          email: details.email,
          otp,
        });

        registrationToken = verification.registrationToken;

        setVerifiedRegistration({
          token: registrationToken,
          expiresAt: Date.now() + verification.expiresIn * 1000,
        });
      }

      // Create the account

      const response = await authApi.register({
        displayName: details.displayName,
        email: details.email,
        password,
        registrationToken,
      });

      // Registration has succeeded.
      // Capture credentials for immediate automatic login.

      const loginPayload = {
        email: details.email,
        password,
      };

      setIsCompleted(true);
      setVerifiedRegistration(null);

      dispatch(clearRegistrationDetails());
      clearPassword();
      reset();

      // Automatically authenticate the newly registered user

      try {
        const session = await loginUser(store, loginPayload);

        toast.success(`Welcome to Chatlify, ${session.user.displayName}!`);

        router.replace("/");
      } catch {
        // Account creation succeeded, but automatic login failed.
        // Do not attempt registration again.

        toast.success(response.message);

        toast.info(
          "Your account has been created. Please sign in to continue.",
        );

        router.replace("/login");
      }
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

      if (apiError?.code === "INVALID_REGISTRATION_TOKEN") {
        setVerifiedRegistration(null);
        setRequiresNewOtp(true);
        reset();

        setError("root", {
          message:
            "Your registration token is invalid or expired. Please request a new code.",
        });

        return;
      }

      setError("root", {
        message: getApiErrorMessage(error),
      });
    } finally {
      requestInProgress.current = false;
      setIsRegistering(false);
    }
  }

  // Submit OTP

  async function handleOtpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (requestInProgress.current) return;

    await handleSubmit(async (values) => {
      await completeRegistration(values.otp);
    })(event);
  }

  // Retry registration without verifying OTP again

  async function handleRegistrationRetry() {
    if (!verifiedRegistration || requestInProgress.current) {
      return;
    }

    await completeRegistration();
  }

  // Resend OTP

  async function handleResend() {
    if (
      !details ||
      !otpDetails ||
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
      const response = await authApi.sendRegistrationOtp({
        email: details.email,
      });

      dispatch(setRegistrationOtpDetails(createOtpTiming(response)));

      setVerifiedRegistration(null);
      setRequiresNewOtp(false);
      reset();

      toast.success(response.message);
    } catch (error) {
      setError("root", {
        message: getApiErrorMessage(error),
      });
    } finally {
      setIsResending(false);
      requestInProgress.current = false;
    }
  }

  // Change email

  function handleChangeEmail() {
    if (requestInProgress.current) return;

    setVerifiedRegistration(null);

    dispatch(clearRegistrationDetails());
    clearPassword();

    router.replace("/signup");
  }

  // Account created — automatic login in progress

  if (isCompleted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-4 py-10 text-center"
      >
        <LoaderCircle className="size-7 animate-spin text-primary" />

        <div>
          <p className="text-sm font-semibold text-foreground">
            Account created successfully.
          </p>

          <p className="mt-2 text-xs text-muted-foreground">
            Signing you into Chatlify...
          </p>
        </div>
      </div>
    );
  }

  if (!details || !otpDetails || !password) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Email information */}

      <div className="flex items-center gap-3 rounded-md border border-border bg-muted p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
          <Mail size={19} strokeWidth={1.7} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            Verification code sent to
          </p>

          <p className="mt-1 break-all text-sm font-semibold">
            {details.email}
          </p>
        </div>
      </div>

      <FormError message={errors.root?.message} />

      {verifiedRegistration && !tokenHasExpired ? (
        <div className="space-y-4">
          <div className="rounded-md border border-success/20 bg-success/5 p-3">
            <p className="text-sm font-medium text-success">
              Email verified successfully.
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Complete your registration to continue.
            </p>
          </div>

          <Button
            type="button"
            loading={isRegistering || isSubmitting}
            loadingText="Creating account..."
            disabled={isResending || !tokenIsValid}
            onClick={handleRegistrationRetry}
          >
            Complete registration
          </Button>
        </div>
      ) : (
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

          {/* OTP expiry and resend */}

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
            loading={isSubmitting || isRegistering}
            loadingText="Verifying and creating account..."
            disabled={isResending || !expiry.isReady || needsNewCode}
          >
            Verify and continue
            <ArrowRight
              size={18}
              className="absolute right-4 transition-transform group-hover:translate-x-1"
            />
          </Button>
        </form>
      )}

      {/* Change email */}

      <div className="border-t border-guide-line pt-5">
        <button
          type="button"
          onClick={handleChangeEmail}
          disabled={isBusy}
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Change email address
        </button>
      </div>
    </div>
  );
}
