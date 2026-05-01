import { toastStore } from "../store/toastStore";
import { ToastType } from "../types/toast";

function createToast(
    message: string,
    type: ToastType = "default"
) {
    const id = crypto.randomUUID();

    const duration = 4000;

    toastStore.add({
        id,
        title: message,
        type,
        duration,
    });

    // ✅ auto remove
    setTimeout(() => {
        toastStore.remove(id);
    }, duration);

    return id;
}

export const toast = Object.assign(
    (message: string) => createToast(message, "default"),
    {
        success: (message: string) => createToast(message, "success"),
        error: (message: string) => createToast(message, "error"),
        loading: (message: string) => createToast(message, "loading"),
        action: (message: string) => createToast(message, "action"),

        dismiss: (id: string) => {
            toastStore.remove(id);
        },

        update: (id: string, data: Partial<any>) => {
            toastStore.update(id, data);
        },

        promise: async <T>(
            promise: Promise<T>,
            messages: {
                loading: string;
                success: string;
                error: string;
            }
        ) => {
            const id = createToast(messages.loading, "loading");

            try {
                const result = await promise;

                toastStore.update(id, {
                    title: messages.success,
                    type: "success",
                });

                return result;
            } catch (err) {
                toastStore.update(id, {
                    title: messages.error,
                    type: "error",
                });

                throw err;
            }
        },
    }
);