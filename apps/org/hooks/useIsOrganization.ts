import { auth } from "@clerk/nextjs/server"

export default function useIsOrganization() {
  const { orgId } = auth()
  if (!orgId) return false
  return true
}
