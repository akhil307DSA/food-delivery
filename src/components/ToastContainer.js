"use client";
import { useCart } from "@/context/CartContext";

export default function ToastContainer() {
  const { toasts } = useCart();
  if (!toasts || toasts.length === 0) return null;
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span>{toast.type === "success" ? "✅" : "⚠️"}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
