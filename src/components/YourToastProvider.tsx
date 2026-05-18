"use client";

import React, { useEffect, useState } from "react";
import { useToast } from "../hooks/useToast";
import { toastStore } from "../store/toastStore";

export const YourToastProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { toasts } = useToast();

  // SSR safe mount check
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // inject animation style safely
    if (typeof document !== "undefined") {
      const style = document.createElement("style");

      style.innerHTML = `
        @keyframes yt-slide-in {
          from {
            opacity: 0;
            transform: translateY(-10px) translateX(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0) translateX(0);
          }
        }
      `;

      document.head.appendChild(style);

      return () => {
        document.head.removeChild(style);
      };
    }
  }, []);

  // SSR safe
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <>
      {children}

      <div style={containerStyle}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              ...toastStyle,
              ...getVariantStyle(toast.type),
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 600 }}>
                {toast.title}
              </span>

              {toast.description && (
                <span
                  style={{
                    opacity: 0.7,
                    fontSize: "13px",
                  }}
                >
                  {toast.description}
                </span>
              )}
            </div>

            {toast.action && (
              <button
                onClick={toast.action.onClick}
                style={actionBtn}
              >
                {toast.action.label}
              </button>
            )}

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

function getVariantStyle(type: string): React.CSSProperties {
  switch (type) {
    case "success":
      return { background: "#16a34a" };

    case "error":
      return { background: "#dc2626" };

    case "loading":
      return { background: "#2563eb" };

    case "action":
      return { background: "#7c3aed" };

    default:
      return {
        background: "rgba(255,255,255,0.08)",
      };
  }
}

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
  backdropFilter: "blur(16px)",
  color: "#fff",
  padding: "14px 16px",
  borderRadius: "14px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minWidth: "260px",
  gap: "10px",

  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "0 8px 30px rgba(0,0,0,0.3)",

  animation: "yt-slide-in 0.3s ease",
};

const closeBtn: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "#fff",
  cursor: "pointer",
};

const actionBtn: React.CSSProperties = {
  background: "rgba(255,255,255,0.1)",
  border: "none",
  padding: "6px 10px",
  borderRadius: "8px",
  color: "#fff",
  cursor: "pointer",
  fontSize: "12px",
};