import axios from "axios";
import type { ApiError } from "./auth.types";

export function getApiError(error: unknown): ApiError | null {
  if (!axios.isAxiosError<ApiError>(error)) {
    return null;
  }

  const data = error.response?.data;

  if (!data || typeof data.message !== "string") {
    return null;
  }

  return data;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  const apiError = getApiError(error);

  if (apiError) {
    return apiError.message;
  }

  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }

    if (!error.response) {
      return "Unable to connect to the server. Please try again.";
    }
  }

  return fallback;
}
