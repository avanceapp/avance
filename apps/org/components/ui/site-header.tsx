"use client"

import { Icons } from "@/components/icons"
import Link from "@/components/primitive/link"
import {
  MainNavigation,
  Props as MainNavigationProps,
} from "@/components/ui/main-navigation"
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import {
  OrganizationSwitcher,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs"

interface Props {
  title: string
  space?: string
  links: MainNavigationProps["links"]
}
export function SiteHeader({ title, space, links }: Props) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-b-slate-200 bg-white dark:border-b-slate-700 dark:bg-slate-900">
      <div className="container flex h-20 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-4 md:gap-8">
          <Link href="/" className="hidden items-center space-x-2 md:flex">
            <Icons.emoji className="hidden text-3xl mr-1 sm:inline-block" />
            <span className="hidden font-bold sm:inline-block">{title}</span>
            {!!space && <span className="text-slate-400">/ {space}</span>}
          </Link>
          <MainNavigation links={links} />
        </div>
        <div>
          <SignedIn>
            <div className="flex flex-row">
              <div className="mr-4">
                <OrganizationSwitcher
                  hidePersonal
                  afterCreateOrganizationUrl="/dashboard"
                  afterSwitchOrganizationUrl="/dashboard"
                />
              </div>
              <UserButton afterSignOutUrl="/" />
            </div>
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
