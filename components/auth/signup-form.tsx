"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";

import { useRegistration } from "@/components/providers/registration-provider";
import { useAppDispatch } from "@/store/hooks";

import {
  setRegistrationDetails,
  setRegistrationOtpDetails,
} from "@/store/features/registration/registration.slice";

import {
  signupSchema,
  type SignupFormValues,
} from "@/lib/validations/auth.schema";

import { authApi } from "@/lib/api/auth.api";
import { getApiErrorMessage } from "@/lib/api/api-error";
import { createOtpTiming } from "@/lib/auth/otp-timing";

export function SignupForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { setPassword } = useRegistration();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: SignupFormValues) {
    clearErrors("root");

    try {
      const email = values.email.trim().toLowerCase();

      const response = await authApi.sendRegistrationOtp({
        email,
      });

      dispatch(
        setRegistrationDetails({
          displayName: values.displayName,
          email,
        }),
      );

      dispatch(setRegistrationOtpDetails(createOtpTiming(response)));

      setPassword(values.password);

      toast.success(response.message);

      router.push("/verify-email");
    } catch (error) {
      setError("root", {
        message: getApiErrorMessage(error),
      });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormError message={errors.root?.message} />

      <Input
        label="Display name"
        placeholder="Enter your name"
        autoComplete="name"
        icon={<UserRound size={18} strokeWidth={1.7} />}
        error={errors.displayName?.message}
        disabled={isSubmitting}
        {...register("displayName")}
      />

      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        icon={<Mail size={18} strokeWidth={1.7} />}
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <div>
        <PasswordInput
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          error={errors.password?.message}
          disabled={isSubmitting}
          {...register("password")}
        />

        <p className="mt-2 text-xs text-muted-foreground">
          Use at least 15 characters.
        </p>
      </div>

      <PasswordInput
        label="Confirm password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
        {...register("confirmPassword")}
      />

      <Button
        type="submit"
        loading={isSubmitting}
        loadingText="Sending verification code..."
      >
        Create account
        <ArrowRight
          size={18}
          className="absolute right-4 transition-transform group-hover:translate-x-1"
        />
      </Button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        We&apos;ll send a verification code to your email address to complete
        your registration.
      </p>
    </form>
  );
}
