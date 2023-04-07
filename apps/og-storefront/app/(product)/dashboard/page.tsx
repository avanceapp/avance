import DashboardSignedOut from "@/app/(product)/dashboard/signed-out"
import { SignedIn, SignedOut } from "@clerk/nextjs/app-beta"

export default function Dashboard() {
  return (
    <>
      <SignedIn>
        <h1>Dashboard</h1>
      </SignedIn>
      <SignedOut>
        <DashboardSignedOut />
      </SignedOut>
    </>
  )
}
