import RedirectToSignIn from "@/components/RedirectToSignIn"
import { IsNotOrganization } from "@/components/control/organization"
import Link from "@/components/ui/link"
import { SignedIn, SignedOut } from "@clerk/nextjs/app-beta"
import { useTranslations } from "next-intl"

export default function Dashboard() {
  const t = useTranslations("dashboard")
  return (
    <>
      <SignedIn>
        <h1>Dashboard</h1>
        <IsNotOrganization>
          <p>
            {t.rich("notAnOrganization", {
              link: (chunks) => (
                <Link className="link" href="/create-organization">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </IsNotOrganization>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
