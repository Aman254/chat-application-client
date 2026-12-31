import "client-only";

import axios from "axios";

import { authApi } from "@/lib/api/auth.api";
import type { AuthResponse, LoginRequest } from "@/lib/api/auth.types";

import type { AppStore } from "@/store/store";

import {
  setAuthenticatedUser,
  clearAuth,
  setAuthUnavailable,
} from "@/store/features/auth/auth.slice";

import { tokenManager } from "./token-manager";
import { withSessionLock } from "./session-lock";

let refreshPromise: Promise<AuthResponse> | null = null;
let logoutPromise: Promise<void> | null = null;
let sessionVersion = 0;

class SessionChangedError extends Error {
  constructor() {
    super("Authentication session has changed.");
    this.name = "SessionChangedError";
  }
}

function applySession(store: AppStore, response: AuthResponse): void {
  tokenManager.setToken(response.accessToken, response.expiresIn);

  store.dispatch(setAuthenticatedUser(response.user));
}

function clearSession(store: AppStore): void {
  tokenManager.clearToken();
  store.dispatch(clearAuth());
}

export function isInvalidSession(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 401;
}

export async function loginUser(
  store: AppStore,
  payload: LoginRequest,
): Promise<AuthResponse> {
  const version = ++sessionVersion;

  return withSessionLock(async () => {
    if (version !== sessionVersion) {
      throw new SessionChangedError();
    }

    const response = await authApi.login(payload);

    if (version !== sessionVersion) {
      throw new SessionChangedError();
    }

    applySession(store, response);

    return response;
  });
}

export function refreshSession(store: AppStore): Promise<AuthResponse> {
  if (logoutPromise) {
    return Promise.reject(new SessionChangedError());
  }

  if (refreshPromise) {
    return refreshPromise;
  }

  const version = sessionVersion;

  const request = withSessionLock(async () => {
    if (version !== sessionVersion) {
      throw new SessionChangedError();
    }

    try {
      const response = await authApi.refresh();

      if (version !== sessionVersion) {
        throw new SessionChangedError();
      }

      applySession(store, response);

      return response;
    } catch (error) {
      if (version === sessionVersion) {
        if (isInvalidSession(error)) {
          sessionVersion++;
          clearSession(store);
        }
      }

      throw error;
    }
  });

  refreshPromise = request.finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

export async function initializeSession(store: AppStore): Promise<void> {
  const version = sessionVersion;

  try {
    await refreshSession(store);
  } catch (error) {
    if (version !== sessionVersion || error instanceof SessionChangedError) {
      return;
    }

    if (isInvalidSession(error)) {
      clearSession(store);
      return;
    }

    tokenManager.clearToken();
    store.dispatch(setAuthUnavailable());
  }
}

export function logoutUser(store: AppStore): Promise<void> {
  if (logoutPromise) {
    return logoutPromise;
  }

  sessionVersion++;

  tokenManager.clearToken();
  store.dispatch(clearAuth());

  logoutPromise = withSessionLock(async () => {
    await authApi.logout();
  }).finally(() => {
    logoutPromise = null;
  });

  return logoutPromise;
}

export function invalidateSession(store: AppStore): void {
  sessionVersion++;
  clearSession(store);
}

export function getSessionVersion(): number {
  return sessionVersion;
}
