import { SiteHeader } from "@/app/(product)/site-header"

interface ProductLayoutProps {
  children: React.ReactNode
}

export default function ProductLayout({ children }: ProductLayoutProps) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  )
}
