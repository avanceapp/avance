import Redirect from "@/components/control/redirect"
import { SignedIn, SignedOut } from "@clerk/nextjs"

export default function Home() {
  return (
    <>
      <SignedIn>
        <Redirect to="/dashboard" />
      </SignedIn>
      <SignedOut>Home</SignedOut>
    </>
  )
}
