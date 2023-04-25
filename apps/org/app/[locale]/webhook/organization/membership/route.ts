import { ClerkOrganizationMembershipEventCatalog } from "@/app/[locale]/webhook/organization/membership/types"
import { verifyWebhook } from "@/lib/clerk"
import prismaClient from "database/client"
import { NextResponse } from "next/server"

const secret = process.env.CLERK_ORG_MEMBERSHIP_WEBHOOK_SECRET_KEY || ""

export async function POST(request: Request) {
  const clerkEvent =
    await verifyWebhook<ClerkOrganizationMembershipEventCatalog>({
      request,
      secret,
    })

  if (clerkEvent === null) {
    return NextResponse.json(
      { message: "Invalid payload/headers" },
      { status: 400 }
    )
  }

  try {
    switch (clerkEvent.type) {
      case "organizationMembership.created":
      case "organizationMembership.updated": {
        const { id, ...attributes } = clerkEvent.data
        await prismaClient.organization.update({
          where: { id },
          data: {
            users: {
              set: [{ externalId: attributes.public_user_data.user_id }],
            },
          },
        })
        break
      }
      case "organizationMembership.deleted": {
        const { id, ...attributes } = clerkEvent.data
        await prismaClient.organization.update({
          where: { id: attributes.organization.id },
          data: {
            users: {
              disconnect: [{ externalId: attributes.public_user_data.user_id }],
            },
          },
        })
      }
      default:
        break
    }
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
  return NextResponse.json({}, { status: 200 })
}
