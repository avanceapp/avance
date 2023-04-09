# Webhooks

This folder will contain all of the webhooks created for interacting with services such as Clerk.

## Clerk

Webhooks are to be configured in the Clerk Dashboard, Webhooks section.

### Testing locally

Webhooks are designed to work with public URLs. As such, testing locally requires some additional effort.

This section is about local testing, which is usually done only during development. Once you go to production, you'll need to replace your production public URLs in your webhook configuration.

Testing webhooks locally requires some sort of public server that can tunnel requests to your localhost. We use [ngrok](https://ngrok.com/) for this purpose.
