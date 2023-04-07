"use client"

import { SignIn as SignInForm } from "@clerk/nextjs"

export default function SignIn() {
  return (
    <main className="flex items-center justify-center w-full h-screen">
      <SignInForm signUpUrl="/sign-up" afterSignInUrl="/dashboard" />
    </main>
  )
}
