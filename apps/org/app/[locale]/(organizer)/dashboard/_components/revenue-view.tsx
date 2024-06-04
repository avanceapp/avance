import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useFormatter } from "next-intl"

export default function RevenueView() {
  const statistics = {
    weeklyRevenue: {
      amount: 331.68,
      trend: 0.201234,
    },
    monthlyRevenue: {
      amount: 1082.74,
      trend: 0.054,
    },
  }
  const formatter = useFormatter()
  return (
    <div className="py-4 md:py-8 grid gap-4 md:grid-cols-2 md:gap-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Weekly Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatter.number(statistics.weeklyRevenue.amount, {
              style: "currency",
              currency: "EUR",
            })}
          </div>
          <p className="text-xs text-muted-foreground">
            {formatter.number(statistics.weeklyRevenue.trend, {
              style: "percent",
              maximumSignificantDigits: 4,
              signDisplay: "always",
            })}{" "}
            from last week
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatter.number(statistics.monthlyRevenue.amount, {
              style: "currency",
              currency: "EUR",
            })}
          </div>
          <p className="text-xs text-muted-foreground">
            {formatter.number(statistics.monthlyRevenue.trend, {
              style: "percent",
              maximumSignificantDigits: 4,
              signDisplay: "always",
            })}{" "}
            from last month
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
