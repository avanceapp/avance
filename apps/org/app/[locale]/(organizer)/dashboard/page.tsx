import {
  IsNotOrganization,
  IsOrganization,
} from "@/components/control/organization"
import Link from "@/components/primitive/link"
import UndrawEvents from "@/components/svgs/undraw-events"
import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"

function EmptyPlaceholder() {
  const t = useTranslations("dashboard")
  return (
    <>
      <h2 className="text-4xl lg:text-5xl font-bold">{t("title")}</h2>
      <div className="flex flex-col items-center gap-4">
        <UndrawEvents className="py-8" width="16rem" height="16rem" />
        <p className="text-center md:text-2xl font-bold">
          Looks like you have no event yet. Let’s change that !
        </p>
        <Button asChild>
          <Link href="/event/create">Create an event to get started</Link>
        </Button>
      </div>
    </>
  )
}

export default function Dashboard() {
  const t = useTranslations("dashboard")
  return (
    <>
      <IsOrganization>
        <EmptyPlaceholder />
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
