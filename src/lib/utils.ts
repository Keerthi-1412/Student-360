import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// merge class names, later tailwind classes win
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
