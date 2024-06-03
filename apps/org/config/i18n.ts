export const locales = ["fr", "en"] as const
export type AllowedLocale = (typeof locales)[number]
