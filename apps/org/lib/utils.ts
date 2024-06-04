import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Returns a random item from an array
 */
export function randItem<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}
