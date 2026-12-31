export interface AuthUser {
  message: string;
  userId: string;
  displayName: string;
  email: string;
  emailVerified: boolean;
}

export type AuthStatus = "initializing" | "authenticated" | "unauthenticated";

export interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
}
