import RevenueView from "@/app/[locale]/(organizer)/dashboard/_components/revenue-view"
import EmptyPlaceholder from "@/app/[locale]/(organizer)/dashboard/empty"
import Link from "@/components/primitive/link"
import useIsOrganization from "@/hooks/useIsOrganization"
import { useTranslations } from "next-intl"

const events = [
  {
    name: "Ciclobrava",
    startDate: new Date().getUTCDate(),
    endDate: new Date().getUTCDate(),
    tracks: 3,
  },
  {
    name: "Les Bosses du 13",
    startDate: new Date().getUTCDate(),
    endDate: new Date().getUTCDate(),
    tracks: 5,
  },
]

export default function Dashboard() {
  const t = useTranslations("dashboard")
  const isOrganization = useIsOrganization()

  if (!isOrganization) {
    return (
      <p>
        {t.rich("notAnOrganization", {
          link: (chunks) => (
            <Link className="link" href="/create-organization">
              {chunks}
            </Link>
          ),
        })}
      </p>
    )
  }

  if (events.length === 0) {
    return <EmptyPlaceholder />
  }

  return (
    <>
      <ul>
        <h2 className="text-4xl lg:text-5xl font-bold">{t("title")}</h2>
        <RevenueView />
        {events.map((event) => (
          <li>{event.name}</li>
        ))}
      </ul>
    </>
  )
}
