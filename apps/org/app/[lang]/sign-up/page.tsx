"use client"

import { SignUp as SignUpForm } from "@clerk/nextjs"

export default function SignUp() {
  return (
    <main className="flex items-center justify-center w-full h-screen">
      <SignUpForm signInUrl="/sign-in" />
    </main>
  )
}
