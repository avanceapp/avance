import { ClerkPublicMetadata } from "@/types/clerk"

export type ClerkOrganizationEventCatalog =
  | {
      object: "event"
      type: "organization.created"
      data: {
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
    }
  | {
      object: "event"
      type: "organization.updated"
      data: {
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
    }
  | {
      object: "event"
      type: "organization.deleted"
      data: {
        deleted: boolean
        id: string
        object: "organization"
      }
    }
