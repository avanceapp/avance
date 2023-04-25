"use client"
import { useAuth } from "@clerk/nextjs"

interface OrganizationControlProps {
  children: React.ReactNode
}

export function IsOrganization({ children }: OrganizationControlProps) {
  const { orgId } = useAuth()
  if (!orgId) return null
  return <>{children}</>
}

export function IsNotOrganization({ children }: OrganizationControlProps) {
  const { orgId } = useAuth()
  if (orgId) return null
  return <>{children}</>
}
