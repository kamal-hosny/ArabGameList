"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "@/store";

interface AppProviderProps {
  children: ReactNode;
}

/**
 * Root client provider wrapping Redux store and redux-persist state rehydration.
 */
export function AppProvider({ children }: AppProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
