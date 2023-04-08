export interface NavItem {
  title: string
  href: string
  disabled?: boolean
  external?: boolean
}

interface SiteConfig {
  name: string
  description: string
  mainNav: NavItem[]
}

export const siteConfig: SiteConfig = {
  name: "Avance",
  description: "A plateform for sporting events organizers and participants",
  mainNav: [{ title: "Dashboard", href: "/dashboard" }],
}
