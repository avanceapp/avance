"use client"

import NowView from "@/app/[locale]/(organizer)/dashboard/_components/now-view"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsView() {
  return (
    <Tabs
      defaultValue="now"
      className="w-[400px]"
      onChange={() => console.log("tab changed from tabs")}
    >
      <TabsList onChange={() => console.log("tab changed from tabslist")}>
        <TabsTrigger value="now">Now</TabsTrigger>
        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        <TabsTrigger value="past" disabled>
          Past
        </TabsTrigger>
      </TabsList>
      <TabsContent value="now">
        <NowView />
      </TabsContent>
      <TabsContent value="upcoming">Change your password here.</TabsContent>
    </Tabs>
  )
}
