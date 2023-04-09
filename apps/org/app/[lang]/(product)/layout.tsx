import { SiteHeader } from "@/app/[lang]/(product)/site-header"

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
