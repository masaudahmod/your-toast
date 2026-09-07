import { useSyncExternalStore } from "react";
import { toastStore } from "../store/toastStore";

export function useToast() {
  const toasts = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
    toastStore.getServerSnapshot
  );

  return { toasts };
}