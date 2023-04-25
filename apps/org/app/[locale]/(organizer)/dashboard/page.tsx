import {
  IsNotOrganization,
  IsOrganization,
} from "@/components/control/organization"
import Link from "@/components/ui/link"
import { useTranslations } from "next-intl"

export default function Dashboard() {
  const t = useTranslations("dashboard")
  return (
    <>
      <IsOrganization>
        <p>Create an event to get started</p>
      </IsOrganization>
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
    </>
  )
}
