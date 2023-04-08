"use client"
import { RedirectToSignIn } from "@clerk/nextjs"

export default function DashboardSignedOut() {
  return <RedirectToSignIn redirectUrl="/dashboard" />
}
