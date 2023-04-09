import { auth } from "@clerk/nextjs/app-beta"

interface OrganizationControlProps {
  children: React.ReactNode
}

export function IsOrganization({ children }: OrganizationControlProps) {
  const authObject = auth()
  if (!authObject.orgId) return null
  return <>{children}</>
}

export function IsNotOrganization({ children }: OrganizationControlProps) {
  const authObject = auth()
  if (authObject.orgId) return null
  return <>{children}</>
}
