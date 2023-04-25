import RedirectToSignIn from "@/components/RedirectToSignIn"
import {
  CreateOrganization as CreateOrganizationForm,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs/app-beta"

export default function CreateOrganization() {
  return (
    <>
      <SignedIn>
        <main className="flex items-center justify-center w-full h-screen">
          <CreateOrganizationForm afterCreateOrganizationUrl="/dashboard" />
        </main>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
