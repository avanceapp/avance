import ClientProviders from "@/components/ClientProviders"
import { inter } from "@/lib/fonts"
import "@/styles/globals.css"
import { ClerkProvider } from "@clerk/nextjs/app-beta"

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <ClientProviders>
      <html lang="en" className={`${inter.className}`}>
        <head>
          <title>Next.js 13 with Clerk</title>
        </head>
        <ClerkProvider>
          <body className="min-h-screen bg-white font-sans text-slate-900 antialiased dark:bg-slate-900 dark:text-slate-50">
            {children}
          </body>
        </ClerkProvider>
      </html>
    </ClientProviders>
  )
}
