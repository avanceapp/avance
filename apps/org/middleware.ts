import { withClerkMiddleware } from "@clerk/nextjs/server"
import createIntlMiddleware from "next-intl/middleware"

// https://beta.nextjs.org/docs/guides/internationalization#routing-overview
export type SupportedLocales = "fr" | "en"
const locales: SupportedLocales[] = ["fr", "en"]

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale: "fr",
})

export default withClerkMiddleware(intlMiddleware)

// Stop Middleware running on static files and public folder
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next
     * - static (static files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!static|.*\\..*|_next|favicon.ico).*)",
  ],
}
