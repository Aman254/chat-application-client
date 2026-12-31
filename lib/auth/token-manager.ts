import "client-only";

let accessToken: string | null = null;
let expiresAt = 0;

const EXPIRY_BUFFER_MS = 30_000;

export const tokenManager = {
  setToken(token: string, expiresIn: number): void {
    accessToken = token;
    expiresAt = Date.now() + expiresIn * 1000;
  },

  getToken(): string | null {
    return accessToken;
  },

  getExpiresAt(): number {
    return expiresAt;
  },

  hasToken(): boolean {
    return accessToken !== null;
  },

  isTokenExpired(): boolean {
    if (!accessToken) {
      return true;
    }

    return Date.now() >= expiresAt;
  },

  shouldRefresh(): boolean {
    if (!accessToken) {
      return true;
    }

    return Date.now() >= expiresAt - EXPIRY_BUFFER_MS;
  },

  clearToken(): void {
    accessToken = null;
    expiresAt = 0;
  },
};
