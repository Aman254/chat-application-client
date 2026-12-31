import type { AuthUserResponse } from "@/lib/api/auth.types";

export type AuthStatus =
  | "initializing"
  | "authenticated"
  | "unauthenticated"
  | "unavailable";

export interface AuthState {
  user: AuthUserResponse | null;
  status: AuthStatus;
}
