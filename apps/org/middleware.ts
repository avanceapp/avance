import { locales } from "@/config/i18n"
import { localePrefix } from "@/navigation"
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import createIntlMiddleware from "next-intl/middleware"

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale: "fr",
  localePrefix,
})

const isProtectedRoute = createRouteMatcher(["dashboard/(.*)"])

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) auth().protect()

  return intlMiddleware(req)
})

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
