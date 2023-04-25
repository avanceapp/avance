import { ClerkOrganizationEventCatalog } from "@/app/[locale]/webhook/organization/types"
import { verifyWebhook } from "@/lib/clerk"
import type { Prisma } from "database"
import prismaClient from "database/client"
import { NextResponse } from "next/server"

const secret = process.env.CLERK_ORG_WEBHOOK_SECRET_KEY || ""

export async function POST(request: Request) {
  const clerkEvent = await verifyWebhook<ClerkOrganizationEventCatalog>({
    request,
    secret,
  })

  if (clerkEvent === null) {
    return NextResponse.json(
      { message: "Invalid payload/headers" },
      { status: 400 }
    )
  }

  // Handle the webhook
  try {
    switch (clerkEvent.type) {
      case "organization.created":
      case "organization.updated":
        const { id, ...attributes } = clerkEvent.data
        await prismaClient.organization.upsert({
          where: { id },
          update: {
            name: attributes.name,
            slug: attributes.slug,
            logoUrl: attributes.logo_url,
            createdBy: attributes.created_by,
            createdAt: attributes.created_at,
            updatedAt: attributes.updated_at,
            publicMetadata: attributes.public_metadata as Prisma.JsonObject,
          },
          create: {
            id,
            name: attributes.name,
            slug: attributes.slug,
            logoUrl: attributes.logo_url,
            createdBy: attributes.created_by,
            createdAt: attributes.created_at,
            updatedAt: attributes.updated_at,
            publicMetadata: attributes.public_metadata as Prisma.JsonObject,
          },
        })
        break
      case "organization.deleted":
        if (clerkEvent.data.deleted !== true)
          return NextResponse.json(
            { message: "Webhook responded with no deletion intent" },
            { status: 500 }
          )
        await prismaClient.organization.delete({
          where: { id: clerkEvent.data.id },
        })
        break
      default:
        return NextResponse.json({}, { status: 200 })
    }
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
  return NextResponse.json({}, { status: 200 })
}
