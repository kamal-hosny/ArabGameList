import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, User } from "@/types";

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

interface SignInPayload {
  email: string;
  username?: string;
}

interface SignUpPayload {
  username: string;
  email: string;
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signInSuccess(state, action: PayloadAction<SignInPayload>) {
      const fallbackName = action.payload.email.split("@")[0] || "Player";
      const user: User = {
        id: `usr_${Date.now()}`,
        username: action.payload.username ?? fallbackName,
        email: action.payload.email,
        createdAt: new Date().toISOString(),
      };
      state.user = user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    },
    signUpSuccess(state, action: PayloadAction<SignUpPayload>) {
      const user: User = {
        id: `usr_${Date.now()}`,
        username: action.payload.username,
        email: action.payload.email,
        createdAt: new Date().toISOString(),
      };
      state.user = user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    },
    signOut(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
    },
    setAuthError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { signInSuccess, signUpSuccess, signOut, setAuthError } =
  authSlice.actions;
export default authSlice.reducer;
