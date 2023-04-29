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
        <p>
          <Link href="/event/create">Create an event to get started</Link>
        </p>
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
