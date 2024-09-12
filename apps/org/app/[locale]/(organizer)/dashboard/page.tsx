import NowView from "@/app/[locale]/(organizer)/dashboard/_components/now-view"
import RevenueView from "@/app/[locale]/(organizer)/dashboard/_components/revenue-view"
import UpcomingView from "@/app/[locale]/(organizer)/dashboard/_components/upcoming-view"
import EmptyPlaceholder from "@/app/[locale]/(organizer)/dashboard/empty"
import Link from "@/components/primitive/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
        <Tabs defaultValue="now" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="now">
              <Link href="/dashboard/now">Now</Link>
            </TabsTrigger>
            <TabsTrigger value="upcoming">
              <Link href="/dashboard/upcoming">Upcoming</Link>
            </TabsTrigger>
            <TabsTrigger value="past" disabled>
              Past
            </TabsTrigger>
          </TabsList>
          <TabsContent value="now">
            <NowView />
          </TabsContent>
          <TabsContent value="upcoming">
            <UpcomingView />
          </TabsContent>
        </Tabs>

        {events.map((event) => (
          <li>{event.name}</li>
        ))}
      </ul>
    </>
  )
}
