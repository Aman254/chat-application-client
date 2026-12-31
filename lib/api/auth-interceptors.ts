import "client-only";

import type { AxiosError, InternalAxiosRequestConfig } from "axios";

import { api } from "./axios";

import type { AppStore } from "@/store/store";

import { tokenManager } from "@/lib/auth/token-manager";

import {
  refreshSession,
  getSessionVersion,
  invalidateSession,
} from "@/lib/auth/session-manager";

interface AuthRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
  _accessToken?: string;
  _sessionVersion?: number;
}

export function setupAuthInterceptors(store: AppStore): () => void {
  const requestInterceptor = api.interceptors.request.use(
    async (config: AuthRequestConfig) => {
      const status = store.getState().auth.status;
      const version = getSessionVersion();

      if (status === "unauthenticated") {
        throw new Error("Authentication required.");
      }

      if (tokenManager.shouldRefresh()) {
        await refreshSession(store);
      }

      if (version !== getSessionVersion()) {
        throw new Error("Authentication session has changed.");
      }

      const token = tokenManager.getToken();

      if (!token) {
        throw new Error("Authentication required.");
      }

      config.headers.set("Authorization", `Bearer ${token}`);

      config._accessToken = token;
      config._sessionVersion = version;

      return config;
    },
  );

  const responseInterceptor = api.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
      const originalRequest = error.config as AuthRequestConfig | undefined;

      if (error.response?.status !== 401 || !originalRequest) {
        return Promise.reject(error);
      }

      if (originalRequest._sessionVersion !== getSessionVersion()) {
        return Promise.reject(error);
      }

      if (originalRequest._retry) {
        if (originalRequest._accessToken === tokenManager.getToken()) {
          invalidateSession(store);
        }

        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        const currentToken = tokenManager.getToken();

        if (
          !currentToken ||
          currentToken === originalRequest._accessToken ||
          tokenManager.shouldRefresh()
        ) {
          await refreshSession(store);
        }

        if (originalRequest._sessionVersion !== getSessionVersion()) {
          return Promise.reject(error);
        }

        const newToken = tokenManager.getToken();

        if (!newToken) {
          return Promise.reject(error);
        }

        originalRequest.headers.set("Authorization", `Bearer ${newToken}`);

        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    },
  );

  return () => {
    api.interceptors.request.eject(requestInterceptor);
    api.interceptors.response.eject(responseInterceptor);
  };
}
