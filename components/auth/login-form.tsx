"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";

import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth.schema";

import { loginUser } from "@/lib/auth/session-manager";
import { getApiErrorMessage } from "@/lib/api/api-error";

import { useAppStore, useAppSelector } from "@/store/hooks";

import { selectAuthStatus } from "@/store/features/auth/auth.slice";

export function LoginForm() {
  const router = useRouter();
  const store = useAppStore();

  const authStatus = useAppSelector(selectAuthStatus);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isInitializing = authStatus === "initializing";
  const isBusy = isSubmitting || isInitializing;

  async function onSubmit(values: LoginFormValues) {
    clearErrors("root");

    try {
      const response = await loginUser(store, {
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      toast.success(`Welcome back, ${response.user.displayName}!`);

      router.replace("/");
    } catch (error) {
      setError("root", {
        message: getApiErrorMessage(error),
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      className="space-y-5"
    >
      <FormError message={errors.root?.message} />

      <Input
        label="Email address"
        type="email"
        icon={<Mail className="size-4" />}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isBusy}
        {...register("email")}
      />

      <div className="space-y-2">
        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          disabled={isBusy}
          {...register("password")}
        />

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-primary transition-colors hover:text-primary-hover"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      <Button
        type="submit"
        loading={isSubmitting}
        loadingText="Signing in..."
        disabled={isInitializing}
      >
        Sign in
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Button>
    </form>
  );
}
