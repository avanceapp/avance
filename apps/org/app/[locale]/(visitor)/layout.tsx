import { SiteHeader } from "@/components/ui/site-header"
import { getSiteConfig } from "@/config/site"

interface ProductLayoutProps {
  children: React.ReactNode
}

export default async function ProductLayout({ children }: ProductLayoutProps) {
  const { brand, space, links } = await getSiteConfig()
  return (
    <>
      <SiteHeader title={brand} space={space} links={links} />
      {children}
    </>
  )
}
