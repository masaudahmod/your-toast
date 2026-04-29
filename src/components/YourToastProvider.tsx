import React from "react";
import { useToast } from "../hooks/useToast";
import { toastStore } from "../store/toastStore";

export const YourToastProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { toasts } = useToast();

  return (
    <>
      {children}

      {/* Toast container */}
      <div style={containerStyle}>
        {toasts.map((toast) => (
          <div key={toast.id} style={toastStyle}>
            <div>{toast.title}</div>

            <button
              onClick={() => toastStore.remove(toast.id)}
              style={closeBtn}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

const containerStyle: React.CSSProperties = {
  position: "fixed",
  top: 20,
  right: 20,
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  zIndex: 9999,
};

const toastStyle: React.CSSProperties = {
  background: "#111",
  color: "#fff",
  padding: "12px 16px",
  borderRadius: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minWidth: "250px",
};

const closeBtn: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "#fff",
  cursor: "pointer",
};