"use client"

import { RedirectToSignIn as ClerkRedirectToSignIn } from "@clerk/nextjs"
import type { RedirectOptions } from "@clerk/types"

type RedirectToSignInProps = RedirectOptions

export default function RedirectToSignIn(props: RedirectToSignInProps) {
  return <ClerkRedirectToSignIn {...props} />
}
