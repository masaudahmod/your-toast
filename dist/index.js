// src/store/toastStore.ts
var toasts = [];
var listeners = [];
function notify() {
  listeners.forEach((listener) => listener(toasts));
}
var toastStore = {
  subscribe(listener) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getToasts() {
    return toasts;
  },
  add(toast2) {
    toasts = [toast2, ...toasts].slice(0, 5);
    notify();
  },
  remove(id) {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  },
  update(id, updated) {
    toasts = toasts.map(
      (t) => t.id === id ? { ...t, ...updated } : t
    );
    notify();
  }
};

// src/core/toast.ts
function createToast(message, type = "default") {
  const id = crypto.randomUUID();
  const duration = 4e3;
  toastStore.add({
    id,
    title: message,
    type,
    duration
  });
  setTimeout(() => {
    toastStore.remove(id);
  }, duration);
  return id;
}
var toast = Object.assign(
  (message) => createToast(message, "default"),
  {
    success: (message) => createToast(message, "success"),
    error: (message) => createToast(message, "error"),
    loading: (message) => createToast(message, "loading"),
    action: (message) => createToast(message, "action"),
    dismiss: (id) => {
      toastStore.remove(id);
    },
    update: (id, data) => {
      toastStore.update(id, data);
    },
    promise: async (promise, messages) => {
      const id = createToast(messages.loading, "loading");
      try {
        const result = await promise;
        toastStore.update(id, {
          title: messages.success,
          type: "success"
        });
        return result;
      } catch (err) {
        toastStore.update(id, {
          title: messages.error,
          type: "error"
        });
        throw err;
      }
    }
  }
);

// src/components/YourToastProvider.tsx
import { useEffect as useEffect2, useState as useState2 } from "react";

// src/hooks/useToast.ts
import { useEffect, useState } from "react";
function useToast() {
  const [toasts2, setToasts] = useState(
    toastStore.getToasts()
  );
  useEffect(() => {
    const unsubscribe = toastStore.subscribe(setToasts);
    return unsubscribe;
  }, []);
  return { toasts: toasts2 };
}

// src/components/YourToastProvider.tsx
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var YourToastProvider = ({
  children
}) => {
  const { toasts: toasts2 } = useToast();
  const [mounted, setMounted] = useState2(false);
  useEffect2(() => {
    setMounted(true);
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
  if (!mounted) {
    return /* @__PURE__ */ jsx(Fragment, { children });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    children,
    /* @__PURE__ */ jsx("div", { style: containerStyle, children: toasts2.map((toast2) => /* @__PURE__ */ jsxs(
      "div",
      {
        style: {
          ...toastStyle,
          ...getVariantStyle(toast2.type)
        },
        children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
            /* @__PURE__ */ jsx("span", { style: { fontWeight: 600 }, children: toast2.title }),
            toast2.description && /* @__PURE__ */ jsx(
              "span",
              {
                style: {
                  opacity: 0.7,
                  fontSize: "13px"
                },
                children: toast2.description
              }
            )
          ] }),
          toast2.action && /* @__PURE__ */ jsx(
            "button",
            {
              onClick: toast2.action.onClick,
              style: actionBtn,
              children: toast2.action.label
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => toastStore.remove(toast2.id),
              style: closeBtn,
              children: "\u2715"
            }
          )
        ]
      },
      toast2.id
    )) })
  ] });
};
function getVariantStyle(type) {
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
        background: "rgba(255,255,255,0.08)"
      };
  }
}
var containerStyle = {
  position: "fixed",
  top: 20,
  right: 20,
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  zIndex: 9999
};
var toastStyle = {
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
  animation: "yt-slide-in 0.3s ease"
};
var closeBtn = {
  background: "transparent",
  border: "none",
  color: "#fff",
  cursor: "pointer"
};
var actionBtn = {
  background: "rgba(255,255,255,0.1)",
  border: "none",
  padding: "6px 10px",
  borderRadius: "8px",
  color: "#fff",
  cursor: "pointer",
  fontSize: "12px"
};
export {
  YourToastProvider,
  toast
};
