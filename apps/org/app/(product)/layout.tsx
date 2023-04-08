import { SiteHeader } from "@/app/(product)/site-header"

interface RootLayoutProps {
  children: React.ReactNode
}

export default function ProductLayout({ children }: RootLayoutProps) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  )
}
