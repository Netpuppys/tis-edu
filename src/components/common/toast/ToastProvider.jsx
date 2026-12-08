'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ToastContext from "./ToastContext";

export default function ToastProvider({ children }) {
  const pathname = usePathname();
  const [toasts, setToasts] = useState([]);
  const previousPathRef = useRef(pathname);

  useEffect(() => {
    const previousPath = previousPathRef.current;
    if (previousPath && previousPath !== pathname) {
      window.scrollTo(0, 0);
    }
    previousPathRef.current = pathname;
  }, [pathname]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    (message, status = "success", { duration = 3000, closable = false } = {}) => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, message, status, closable }]);
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast],
  );

  const value = { addToast, toasts };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-[17%] max-w-2xl right-6 z-100000 space-y-2">
        {toasts.map(({ id, message, status = "success", closable = false }) => (
          <div
            key={id}
            className={`px-4 py-2 rounded shadow-md text-white capitalize whitespace-pre-line flex items-start gap-3 ${
              status === "success"
                ? "bg-green-500"
                : status === "error"
                ? "bg-red-600"
                : "bg-yellow-500"
            }`}
          >
            <span className="flex-1">{message}</span>
            {closable && (
              <button
                type="button"
                onClick={() => removeToast(id)}
                className="shrink-0 text-white/80 hover:text-white leading-none"
                aria-label="Close"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}