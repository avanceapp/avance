import Redirect from "@/components/control/redirect"
import { SiteHeader } from "@/components/ui/site-header"
import { getSiteConfig } from "@/config/site"
import { SignedIn, SignedOut } from "@clerk/nextjs/app-beta"

interface ProductLayoutProps {
  children: React.ReactNode
}

export default async function ProductLayout({ children }: ProductLayoutProps) {
  const { brand, space, links } = await getSiteConfig()
  return (
    <>
      <SignedIn>
        <SiteHeader title={brand} space={space} links={links} />
        <div className="container">{children}</div>
      </SignedIn>
      <SignedOut>
        <Redirect to="/sign-in" />
      </SignedOut>
    </>
  )
}
