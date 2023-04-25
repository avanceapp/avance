import { ClerkPublicMetadata } from "@/types/clerk"

interface OrganizationPayload {
  created_at: number
  created_by: string
  id: string
  logo_url: string
  name: string
  object: "organization"
  public_metadata: ClerkPublicMetadata
  slug: string
  updated_at: number
}

interface PublicUserDataPayload {
  first_name: string
  identifier: string
  last_name: string
  profile_image_url: string
  user_id: string
}

export type ClerkOrganizationMembershipEventCatalog = {
  object: "event"
  type:
    | "organizationMembership.created"
    | "organizationMembership.updated"
    | "organizationMembership.deleted"
  data: {
    created_at: number
    id: string
    object: "organization_membership"
    organization: OrganizationPayload
    public_user_data: PublicUserDataPayload
    role: "admin" | "member"
    updated_at: number
  }
}
