import ClientProviders from "@/components/ClientProviders"
import { SupportedLocales } from "@/middleware"
import "@/styles/globals.css"
import { enUS, frFR } from "@clerk/localizations"
import { ClerkProvider } from "@clerk/nextjs/app-beta"
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

interface RootLayoutProps {
  children: React.ReactNode
  params: {
    locale: SupportedLocales
  }
}

const clerkLocalizations = {
  en: enUS,
  fr: frFR,
}

export default function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  return (
    <ClientProviders>
      <html lang={locale} className={`${inter.variable}`}>
        <head>
          <title>Next.js 13 with Clerk</title>
        </head>
        <ClerkProvider localization={clerkLocalizations[locale]}>
          <body className="min-h-screen bg-white font-sans text-slate-900 antialiased dark:bg-slate-900 dark:text-slate-50">
            {children}
          </body>
        </ClerkProvider>
      </html>
    </ClientProviders>
  )
}
