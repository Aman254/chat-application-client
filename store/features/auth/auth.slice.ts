import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthUserResponse } from "@/lib/api/auth.types";
import type { RootState } from "@/store/store";
import type { AuthState } from "./auth.types";

const initialState: AuthState = {
  user: null,
  status: "initializing",
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setAuthenticatedUser(state, action: PayloadAction<AuthUserResponse>) {
      state.user = action.payload;
      state.status = "authenticated";
    },

    clearAuth(state) {
      state.user = null;
      state.status = "unauthenticated";
    },

    setAuthInitializing(state) {
      state.user = null;
      state.status = "initializing";
    },

    setAuthUnavailable(state) {
      state.user = null;
      state.status = "unavailable";
    },
  },
});

export const {
  setAuthenticatedUser,
  clearAuth,
  setAuthInitializing,
  setAuthUnavailable,
} = authSlice.actions;

export const selectAuthUser = (state: RootState) => state.auth.user;

export const selectAuthStatus = (state: RootState) => state.auth.status;

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.status === "authenticated";

export default authSlice.reducer;
