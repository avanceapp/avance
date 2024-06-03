import { locales } from "@/config/i18n"
import { localePrefix } from "@/navigation"
import { withClerkMiddleware } from "@clerk/nextjs/server"
import createIntlMiddleware from "next-intl/middleware"

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale: "fr",
  localePrefix,
})

export default withClerkMiddleware(intlMiddleware)

// Stop Middleware running on static files and public folder
export const config = {
  // Match only internationalized pathnames
  matcher: ["/", "/(fr|en)/:path*"],
}
