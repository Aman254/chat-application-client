import type { SendOtpResponse } from "@/lib/api/auth.types";

export function createOtpTiming(response: SendOtpResponse) {
  const now = Date.now();

  return {
    ...response,
    expiresAt: now + response.expiresIn * 1000,
    resendAvailableAt: now + response.resendAfter * 1000,
  };
}
