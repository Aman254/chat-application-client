"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface RecoveryOtpDetails {
  expiresAt: number;
  resendAvailableAt: number;
}

interface PasswordResetDetails {
  token: string;
  expiresAt: number;
}

interface PasswordRecoveryContextValue {
  email: string | null;
  otpDetails: RecoveryOtpDetails | null;
  resetDetails: PasswordResetDetails | null;

  startRecovery: (
    email: string,
    expiresIn: number,
    resendAfter: number,
  ) => void;

  updateOtpDetails: (expiresIn: number, resendAfter: number) => void;

  setResetToken: (token: string, expiresIn: number) => void;

  clearRecovery: () => void;
}

const PasswordRecoveryContext =
  createContext<PasswordRecoveryContextValue | null>(null);

export function PasswordRecoveryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [email, setEmail] = useState<string | null>(null);

  const [otpDetails, setOtpDetails] = useState<RecoveryOtpDetails | null>(null);

  const [resetDetails, setResetDetails] = useState<PasswordResetDetails | null>(
    null,
  );

  function startRecovery(
    email: string,
    expiresIn: number,
    resendAfter: number,
  ) {
    const now = Date.now();

    setEmail(email);

    setOtpDetails({
      expiresAt: now + expiresIn * 1000,
      resendAvailableAt: now + resendAfter * 1000,
    });

    setResetDetails(null);
  }

  function updateOtpDetails(expiresIn: number, resendAfter: number) {
    const now = Date.now();

    setOtpDetails({
      expiresAt: now + expiresIn * 1000,
      resendAvailableAt: now + resendAfter * 1000,
    });

    setResetDetails(null);
  }

  function setResetToken(token: string, expiresIn: number) {
    setResetDetails({
      token,
      expiresAt: Date.now() + expiresIn * 1000,
    });
  }

  function clearRecovery() {
    setEmail(null);
    setOtpDetails(null);
    setResetDetails(null);
  }

  return (
    <PasswordRecoveryContext.Provider
      value={{
        email,
        otpDetails,
        resetDetails,
        startRecovery,
        updateOtpDetails,
        setResetToken,
        clearRecovery,
      }}
    >
      {children}
    </PasswordRecoveryContext.Provider>
  );
}

export function usePasswordRecovery() {
  const context = useContext(PasswordRecoveryContext);

  if (!context) {
    throw new Error(
      "usePasswordRecovery must be used within PasswordRecoveryProvider",
    );
  }

  return context;
}
