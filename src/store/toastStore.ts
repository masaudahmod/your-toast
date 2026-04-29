import { Toast } from "../types/toast";

type Listener = (toasts: Toast[]) => void;

let toasts: Toast[] = [];
let listeners: Listener[] = [];

function notify() {
  listeners.forEach((listener) => listener(toasts));
}

export const toastStore = {
  subscribe(listener: Listener) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },

  getToasts() {
    return toasts;
  },

  add(toast: Toast) {
    toasts = [toast, ...toasts].slice(0, 5); // max 5 toast
    notify();
  },

  remove(id: string) {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  },

  update(id: string, updated: Partial<Toast>) {
    toasts = toasts.map((t) =>
      t.id === id ? { ...t, ...updated } : t
    );
    notify();
  },
};