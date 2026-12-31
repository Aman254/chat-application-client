import { api, publicApi } from "./axios";

import type {
  EmailRequest,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyRegistrationOtpResponse,
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  AuthResponse,
  AuthUserResponse,
  VerifyPasswordResetOtpResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "./auth.types";

export const authApi = {
  async sendRegistrationOtp(payload: EmailRequest): Promise<SendOtpResponse> {
    const { data } = await publicApi.post<SendOtpResponse>(
      "/auth/register/send-otp",
      payload,
    );

    return data;
  },

  async verifyRegistrationOtp(
    payload: VerifyOtpRequest,
  ): Promise<VerifyRegistrationOtpResponse> {
    const { data } = await publicApi.post<VerifyRegistrationOtpResponse>(
      "/auth/register/verify-otp",
      payload,
    );

    return data;
  },

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    const { data } = await publicApi.post<RegisterResponse>(
      "/auth/register",
      payload,
    );

    return data;
  },

  async login(payload: LoginRequest): Promise<AuthResponse> {
    const { data } = await publicApi.post<AuthResponse>("/auth/login", payload);

    return data;
  },

  async refresh(): Promise<AuthResponse> {
    const { data } = await publicApi.post<AuthResponse>("/auth/refresh");

    return data;
  },

  async logout(): Promise<void> {
    await publicApi.post("/auth/logout");
  },

  async forgotPassword(payload: EmailRequest): Promise<SendOtpResponse> {
    const { data } = await publicApi.post<SendOtpResponse>(
      "/auth/password/forgot",
      payload,
    );

    return data;
  },

  async verifyPasswordResetOtp(
    payload: VerifyOtpRequest,
  ): Promise<VerifyPasswordResetOtpResponse> {
    const { data } = await publicApi.post<VerifyPasswordResetOtpResponse>(
      "/auth/password/verify-otp",
      payload,
    );

    return data;
  },

  async resetPassword(
    payload: ResetPasswordRequest,
  ): Promise<ResetPasswordResponse> {
    const { data } = await publicApi.post<ResetPasswordResponse>(
      "/auth/password/reset",
      payload,
    );

    return data;
  },

  async getCurrentUser(): Promise<AuthUserResponse> {
    const { data } = await api.get<AuthUserResponse>("/users/me");

    return data;
  },
};
