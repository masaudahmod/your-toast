"use client";

import React, { useEffect } from "react";
import { useToast } from "../hooks/useToast";
import { toastStore } from "../store/toastStore";

export function YourToastProvider() {
  const { toasts } = useToast();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const styleId = "your-toast-styles";

    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement("style");

    style.id = styleId;

    style.textContent = `
      @keyframes yt-slide-in {
        from {
          opacity: 0;
          transform: translate3d(20px, -10px, 0) scale(0.96);
        }

        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes yt-slide-out {
        from {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }

        to {
          opacity: 0;
          transform: translate3d(20px, -10px, 0) scale(0.96);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .yt-toast {
          animation: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    return () => {
      style.remove();
    };
  }, []);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      style={containerStyle}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="yt-toast"
          role={
            toast.type === "error"
              ? "alert"
              : "status"
          }
          style={{
            ...toastStyle,
            ...getVariantStyle(toast.type),
          }}
        >
          <div style={contentStyle}>
            {toast.title && (
              <span style={titleStyle}>
                {toast.title}
              </span>
            )}

            {toast.description && (
              <span style={descriptionStyle}>
                {toast.description}
              </span>
            )}
          </div>

          {toast.action && (
            <button
              type="button"
              onClick={toast.action.onClick}
              style={actionBtn}
            >
              {toast.action.label}
            </button>
          )}

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() =>
              toastStore.remove(toast.id)
            }
            style={closeBtn}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function getVariantStyle(
  type: string
): React.CSSProperties {
  switch (type) {
    case "success":
      return {
        background:
          "linear-gradient(135deg, rgba(22,163,74,.9), rgba(21,128,61,.8))",
      };

    case "error":
      return {
        background:
          "linear-gradient(135deg, rgba(220,38,38,.9), rgba(185,28,28,.8))",
      };

    case "loading":
      return {
        background:
          "linear-gradient(135deg, rgba(37,99,235,.9), rgba(29,78,216,.8))",
      };

    case "action":
      return {
        background:
          "linear-gradient(135deg, rgba(124,58,237,.9), rgba(109,40,217,.8))",
      };

    default:
      return {
        background:
          "rgba(20,20,25,.82)",
      };
  }
}

const containerStyle: React.CSSProperties = {
  position: "fixed",
  top: "20px",
  right: "20px",
  zIndex: 99999,

  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "10px",

  width: "min(420px, calc(100vw - 40px))",

  pointerEvents: "none",
};

const toastStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",

  display: "flex",
  alignItems: "center",

  gap: "12px",

  padding: "14px 16px",

  borderRadius: "16px",

  color: "#fff",

  border:
    "1px solid rgba(255,255,255,.14)",

  boxShadow:
    "0 12px 40px rgba(0,0,0,.28)",

  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",

  animation:
    "yt-slide-in .3s cubic-bezier(.16,1,.3,1)",

  pointerEvents: "auto",
};

const contentStyle: React.CSSProperties = {
  flex: 1,

  display: "flex",
  flexDirection: "column",

  minWidth: 0,

  gap: "3px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: 1.4,
};

const descriptionStyle: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: 1.4,
  opacity: 0.75,
};

const closeBtn: React.CSSProperties = {
  flexShrink: 0,

  width: "28px",
  height: "28px",

  display: "grid",
  placeItems: "center",

  border: "none",
  borderRadius: "8px",

  background: "rgba(255,255,255,.08)",

  color: "#fff",

  cursor: "pointer",

  fontSize: "18px",
  lineHeight: 1,
};

const actionBtn: React.CSSProperties = {
  flexShrink: 0,

  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: "8px",

  padding: "7px 10px",

  background: "rgba(255,255,255,.1)",

  color: "#fff",

  cursor: "pointer",

  fontSize: "12px",
  fontWeight: 500,
};