import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { SnackbarMessage, SnackbarVariant } from "../types/snackbar";

type SnackbarContextValue = {
  showMessage: (text: string, variant?: SnackbarVariant) => void;
  success: (text: string) => void;
  error: (text: string) => void;
  info: (text: string) => void;
};

const SnackbarContext = createContext<SnackbarContextValue | undefined>(undefined);

const DEFAULT_DURATION = 2800; 
const MAX_WIDTH_CLASS = "max-w-[320px]"; 

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<SnackbarMessage[]>([]);

  const remove = useCallback((id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const showMessage = useCallback(
    (text: string, variant: SnackbarVariant = "info") => {
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      setMessages((prev) => [...prev, { id, text, variant }]);

      window.setTimeout(() => remove(id), DEFAULT_DURATION);
    },
    [remove]
  );

  const value = useMemo<SnackbarContextValue>(() => {
    const success = (text: string) => showMessage(text, "success");
    const error = (text: string) => showMessage(text, "error");
    const info = (text: string) => showMessage(text, "info");
    return { showMessage, success, error, info };
  }, [showMessage]);

  return (
    <SnackbarContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 space-y-2">
        {messages.map((m) => (
          <div
            key={m.id}
            className={[
              "rounded-md px-4 py-2 text-sm shadow",
              MAX_WIDTH_CLASS,
              "whitespace-pre-wrap break-words",
              m.variant === "success"
                ? "bg-emerald-500 text-white"
                : m.variant === "error"
                ? "bg-red-500 text-white"
                : "bg-gray-800 text-white",
            ].join(" ")}
          >
            {m.text}
          </div>
        ))}
      </div>
    </SnackbarContext.Provider>
  );
}

export function useSnackbar() {
  const ctx = useContext(SnackbarContext);
  if (!ctx) throw new Error("useSnackbar must be used inside SnackbarProvider");
  return ctx;
}
