export interface RegistrationDetails {
  displayName: string;
  email: string;
}

export interface RegistrationOtpDetails {
  message: string;
  expiresIn: number;
  resendAfter: number;
}

export interface RegistrationState {
  details: RegistrationDetails | null;
  otpDetails: RegistrationOtpDetails | null;
}
