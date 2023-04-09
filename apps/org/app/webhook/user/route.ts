import { PrismaClient } from "database"
import { NextResponse } from "next/server"
import { Webhook, WebhookRequiredHeaders } from "svix"

// Generic (and naive) way for the Clerk event
// payload type.
type Event = {
  data: Record<string, string | number>
  object: "event"
  type: EventType
}

type EventType = "user.created" | "user.updated" | "*"

const secret = process.env.CLERK_USER_WEBHOOK_SECRET_KEY || ""

export async function POST(request: Request) {
  const payload = await request.text()
  const headers = Object.fromEntries(request.headers) as
    | WebhookRequiredHeaders
    | Record<string, string>
  const prisma = new PrismaClient()
  const wh = new Webhook(secret)
  let evt: Event | null = null
  try {
    evt = wh.verify(payload, headers) as Event
  } catch (err) {
    return NextResponse.json({}, { status: 400 })
  }

  // Handle the webhook
  const eventType: EventType = evt?.type
  if (["user.created", "user.created"].includes(eventType)) {
    const { id, ...attributes } = evt.data
    const externalId = id as string
    try {
      await prisma.user.upsert({
        where: { externalId },
        update: { attributes },
        create: { externalId, attributes },
      })
    } catch (_) {
      return NextResponse.json({}, { status: 500 })
    }
  }
  return NextResponse.json({}, { status: 200 })
}
