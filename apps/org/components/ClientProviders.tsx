"use client"

interface Props {
  children: React.ReactNode
}
export default function ClientProviders({ children }: Props) {
  return <>{children}</>
}
