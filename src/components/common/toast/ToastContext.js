'use client';

import { createContext, useContext } from "react";

const ToastContext = createContext(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export default ToastContext;