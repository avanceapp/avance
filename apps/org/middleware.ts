import { withClerkMiddleware } from "@clerk/nextjs/server"
import { match } from "@formatjs/intl-localematcher"
import Negotiator from "negotiator"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

// https://beta.nextjs.org/docs/guides/internationalization#routing-overview
let locales = ["fr", "en"]

function getLocale(request: NextRequest) {
  let headers = Object.fromEntries(request.headers)
  let languages = new Negotiator({ headers }).languages()
  let defaultLocale = "fr"

  return match(languages, locales, defaultLocale)
}

export default withClerkMiddleware((request: NextRequest) => {
  // Check if there is any supported locale in the pathname
  const pathname = request.nextUrl.pathname
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request)
    return NextResponse.redirect(new URL(`/${locale}/${pathname}`, request.url))
  }
  return NextResponse.next()
})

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
