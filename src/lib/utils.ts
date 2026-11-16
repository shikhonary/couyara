import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toBengaliNumber(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "০";
  const num = typeof value === "number" ? value : Number(value);
  if (!isNaN(num)) {
    try {
      return num.toLocaleString("bn-BD");
    } catch {
      // fallback if bn-BD locale is not supported
    }
  }
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/[0-9]/g, (w) => bengaliDigits[Number(w)] || w);
}
