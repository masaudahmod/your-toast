import type { Toast } from "../types/toast";

type Listener = () => void;

let toasts: Toast[] = [];
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

export const toastStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot() {
    return toasts;
  },

  getServerSnapshot() {
    return [];
  },

  add(toast: Toast) {
    toasts = [toast, ...toasts].slice(0, 5);
    emit();
  },

  remove(id: string) {
    toasts = toasts.filter((toast) => toast.id !== id);
    emit();
  },

  update(id: string, updated: Partial<Toast>) {
    toasts = toasts.map((toast) =>
      toast.id === id
        ? { ...toast, ...updated }
        : toast
    );

    emit();
  },

  clear() {
    toasts = [];
    emit();
  },

  getToasts() {
    return toasts;
  },
};