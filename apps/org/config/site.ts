import { getTranslations } from "next-intl/server"

export interface NavItem {
  title: string
  href: string
  disabled?: boolean
  external?: boolean
}

interface SiteConfig {
  brand: string
  space: string
  description: string
  links: NavItem[]
}

export async function getSiteConfig(): Promise<SiteConfig> {
  const t = await getTranslations("navigation")
  return {
    brand: t("title"),
    space: t("space"),
    description: "A plateform for sporting events organizers and participants",
    links: [{ title: t("dashboard"), href: "/dashboard" }],
  }
}
