import { Webhook, WebhookRequiredHeaders } from "svix"

// Generic (and naive) way for the Clerk event
// payload type.
interface WebhookEvent {
  data: Record<string, unknown>
  object: "event"
  type: string
}

interface VerifyWebhookParams {
  request: Request
  secret: string
}

export async function verifyWebhook<T extends WebhookEvent = WebhookEvent>({
  request,
  secret,
}: VerifyWebhookParams) {
  const payload = await request.text()
  const headers = Object.fromEntries(request.headers) as
    | WebhookRequiredHeaders
    | Record<string, string>
  const wh = new Webhook(secret)
  let webhookEvent: T | null = null

  try {
    webhookEvent = wh.verify(payload, headers) as T
  } catch (err) {
    return null
  }

  return webhookEvent
}
