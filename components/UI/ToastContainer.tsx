"use client";

import { useEffect } from "react";
import { useViewerStore } from "@/store/viewerStore";

const TOAST_DURATION_MS = 4000;

const STYLES = {
  success: "border-green-800 bg-green-950 text-green-200",
  error: "border-red-800 bg-red-950 text-red-200",
  info: "border-blue-800 bg-blue-950 text-blue-200",
} as const;

export function ToastContainer() {
  const toasts = useViewerStore((s) => s.toasts);
  const removeToast = useViewerStore((s) => s.removeToast);

  return (
    <div className="pointer-events-none fixed bottom-4 left-3 right-3 z-50 flex flex-col items-stretch gap-2 sm:left-auto sm:right-4 sm:items-end">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onDismiss={removeToast}
        />
      ))}
    </div>
  );
}

interface ToastItemProps {
  id: string;
  message: string;
  type: keyof typeof STYLES;
  onDismiss: (id: string) => void;
}

function ToastItem({ id, message, type, onDismiss }: ToastItemProps) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [id, onDismiss]);

  return (
    <div
      className={`pointer-events-auto rounded-lg border px-3 py-2 text-xs shadow-lg sm:max-w-sm sm:px-4 sm:py-2.5 sm:text-sm ${STYLES[type]}`}
      role="status"
    >
      {message}
    </div>
  );
}
