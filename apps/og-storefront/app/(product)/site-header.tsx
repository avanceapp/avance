"use client"

import { MainNavigation } from "@/app/(product)/main-navigation"
import { Icons } from "@/components/icons"
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import Link from "next/link"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-b-slate-200 bg-white dark:border-b-slate-700 dark:bg-slate-900">
      <div className="container flex h-20 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="hidden items-center space-x-2 md:flex">
            <Icons.emoji className="hidden text-3xl mr-1 sm:inline-block" />
            <span className="hidden font-bold sm:inline-block">Avance</span>
          </Link>
          <MainNavigation />
        </div>
        <div>
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className={navigationMenuTriggerStyle()}>
              <span>Login</span>
            </Link>
            <Link href="/sign-up" className={navigationMenuTriggerStyle()}>
              <span>Signup</span>
            </Link>
          </SignedOut>
        </div>
      </div>
    </header>
  )
}
