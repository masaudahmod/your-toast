import { toastStore } from "../store/toastStore";
import type {
  ToastOptions,
  ToastPromiseMessages,
  ToastType,
} from "../types/toast";

function isBrowser() {
  return typeof window !== "undefined";
}

function generateId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

function createToast(
  message: string,
  type: ToastType = "default",
  options: ToastOptions = {}
) {
  // Never try to create browser toast during SSR.
  if (!isBrowser()) {
    return "";
  }

  const id = generateId();

  const duration = options.duration ?? 4000;

  toastStore.add({
    id,
    title: message,
    type,
    duration,
    description: options.description,
    action: options.action,
  });

  if (duration !== Infinity && duration > 0) {
    setTimeout(() => {
      toastStore.remove(id);
    }, duration);
  }

  return id;
}

function createTypedToast(
  type: ToastType,
  message: string,
  options?: ToastOptions
) {
  return createToast(message, type, options);
}

export const toast = Object.assign(
  (message: string, options?: ToastOptions) =>
    createToast(message, "default", options),

  {
    success: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("success", message, options),

    error: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("error", message, options),

    warning: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("action", message, options),

    info: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("default", message, options),

    loading: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("loading", message, {
        duration: Infinity,
        ...options,
      }),

    action: (
      message: string,
      options?: ToastOptions
    ) =>
      createTypedToast("action", message, options),

    dismiss(id?: string) {
      if (!isBrowser()) return;

      if (id) {
        toastStore.remove(id);
      } else {
        toastStore.clear();
      }
    },

    update(
      id: string,
      data: Partial<{
        title: string;
        description: string;
        type: ToastType;
        duration: number;
        action: ToastOptions["action"];
      }>
    ) {
      if (!isBrowser()) return;

      toastStore.update(id, data);
    },

    async promise<T>(
      promise: Promise<T>,
      messages: ToastPromiseMessages<T>
    ) {
      const id = createToast(
        messages.loading,
        "loading",
        {
          duration: Infinity,
        }
      );

      try {
        const result = await promise;

        const successMessage =
          typeof messages.success === "function"
            ? messages.success(result)
            : messages.success;

        if (id) {
          toastStore.update(id, {
            title: successMessage,
            type: "success",
            duration: 4000,
          });

          setTimeout(() => {
            toastStore.remove(id);
          }, 4000);
        }

        return result;
      } catch (error) {
        const errorMessage =
          typeof messages.error === "function"
            ? messages.error(error)
            : messages.error;

        if (id) {
          toastStore.update(id, {
            title: errorMessage,
            type: "error",
            duration: 4000,
          });

          setTimeout(() => {
            toastStore.remove(id);
          }, 4000);
        }

        throw error;
      }
    },
  }
);