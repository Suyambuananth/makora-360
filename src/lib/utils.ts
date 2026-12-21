import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDesignTypeLabel(type: "our-design" | "customised"): string {
  return type === "our-design" ? "Our Design" : "Customised Design";
}
