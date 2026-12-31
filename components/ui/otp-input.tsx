"use client";

import { OTPInput as OTPInputPrimitive } from "input-otp";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
  id?: string;
}

export function OtpInput({
  value,
  onChange,
  disabled,
  error,
  id = "otp",
}: OtpInputProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-3 block text-[13px] font-semibold">
        Verification code
      </label>

      <OTPInputPrimitive
        id={id}
        name="otp"
        maxLength={6}
        value={value}
        onChange={onChange}
        disabled={disabled}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="^[0-9]*$"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        containerClassName="w-full"
        render={({ slots }) => (
          <div className="grid w-full grid-cols-6 gap-2 sm:gap-3">
            {slots.map((slot, index) => (
              <div
                key={index}
                className={`relative flex h-14 items-center justify-center rounded-md border bg-card text-xl font-semibold tabular-nums transition-all ${
                  error
                    ? "border-danger"
                    : slot.isActive
                      ? "border-primary ring-2 ring-primary/10"
                      : "border-border"
                }`}
              >
                {slot.char}

                {slot.hasFakeCaret && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-5 w-px animate-pulse bg-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      />

      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
