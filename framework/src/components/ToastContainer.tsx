import React from "react";
import { useAuthStore } from "../store/useAuthStore";

export default function ToastContainer() {
  const { toasts, removeToast } = useAuthStore();

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={
            "toast " +
            (toast.variant === "success" ? "toast--success" : "toast--error")
          }
        >
          <span className="toast-icon" aria-hidden="true">
            {toast.variant === "success" ? "✓" : "!"}
          </span>
          <span className="toast-message">{toast.description}</span>
          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Close toast"
            className="toast-close"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
