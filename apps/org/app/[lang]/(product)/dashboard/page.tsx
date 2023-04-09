import RedirectToSignIn from "@/components/RedirectToSignIn"
import { IsNotOrganization } from "@/components/control/organization"
import { SignedIn, SignedOut } from "@clerk/nextjs/app-beta"
import Link from "next/link"

export default function Dashboard() {
  return (
    <>
      <SignedIn>
        <h1>Dashboard</h1>
        <IsNotOrganization>
          <p>
            It looks like you're not part of an organization.{" "}
            <Link className="link" href="/create-organization">
              Let's change that first
            </Link>
            .
          </p>
        </IsNotOrganization>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
