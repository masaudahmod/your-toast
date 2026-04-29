import { toastStore } from "../store/toastStore";
import { ToastType } from "../types/toast";

function createToast(
  message: string,
  type: ToastType = "default"
) {
  const id = crypto.randomUUID();

  toastStore.add({
    id,
    title: message,
    type,
    duration: 4000,
  });

  return id;
}

export const toast = Object.assign(
  (message: string) => createToast(message, "default"),
  {
    success: (message: string) =>
      createToast(message, "success"),

    error: (message: string) =>
      createToast(message, "error"),

    loading: (message: string) =>
      createToast(message, "loading"),

    action: (message: string) =>
      createToast(message, "action"),
  }
);