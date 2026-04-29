import { useEffect, useState } from "react";
import { toastStore } from "../store/toastStore";
import { Toast } from "../types/toast";

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>(
    toastStore.getToasts()
  );

  useEffect(() => {
    const unsubscribe = toastStore.subscribe(setToasts);
    return unsubscribe;
  }, []);

  return { toasts };
}