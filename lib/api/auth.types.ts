export interface EmailRequest {
  email: string;
}

export interface SendOtpResponse {
  message: string;
  expiresIn: number;
  resendAfter: number;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyRegistrationOtpResponse {
  message: string;
  registrationToken: string;
  expiresIn: number;
}

export interface RegisterRequest {
  displayName: string;
  email: string;
  password: string;
  registrationToken: string;
}

export interface RegisterResponse {
  message: string;
  userId: string;
  displayName: string;
  email: string;
  emailVerified: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type UserRole = "USER" | "ADMIN";

export interface AuthUserResponse {
  id: string;
  displayName: string;
  email: string;
  avatarUrl: string | null;
  bio: string | null;
  emailVerified: boolean;
  role: UserRole;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: number;
  user: AuthUserResponse;
}

export interface VerifyPasswordResetOtpResponse {
  message: string;
  resetToken: string;
  expiresIn: number;
}

export interface ResetPasswordRequest {
  email: string;
  resetToken: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  path: string;
  timestamp: string;
  fieldErrors: Record<string, string> | null;
}
