import { ToastType } from "../types/toast";

export const variantStyles: Record<ToastType, string> = {
  default: "yt-bg yt-text",
  success: "yt-success",
  error: "yt-error",
  loading: "yt-loading",
  action: "yt-action",
};