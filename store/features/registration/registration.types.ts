import type { SendOtpResponse } from "@/lib/api/auth.types";

export interface RegistrationDetails {
  displayName: string;
  email: string;
}

export interface RegistrationOtpDetails extends SendOtpResponse {
  expiresAt: number;
  resendAvailableAt: number;
}

export interface RegistrationState {
  details: RegistrationDetails | null;
  otpDetails: RegistrationOtpDetails | null;
}
