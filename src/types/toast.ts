export type ToastType =
  | "default"
  | "success"
  | "error"
  | "loading"
  | "action";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface Toast {
  id: string;
  title?: string;
  description?: string;
  type: ToastType;
  duration?: number;
  action?: ToastAction;
}