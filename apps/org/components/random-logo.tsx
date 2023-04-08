"use client"

import { useHasMounted } from "@/hooks/useHasMounted"
import { randItem } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { HTMLAttributes, useEffect, useRef } from "react"

const headerIcons = [
  "🚴‍♂️",
  "🚴‍♀️",
  "🏃‍♂️",
  "🏃‍♀️",
  "🚵‍♂️",
  "🚵‍♀️",
  "🏌️‍♂️",
  "🏌️‍♀️",
  "🏋️‍♂️",
  "🏋️‍♀️",
  "🧗‍♂️",
  "🧗‍♀️",
]

export default function RandomLogo(props: HTMLAttributes<HTMLSpanElement>) {
  const chosenEmoji = randItem(headerIcons)

  const hasMounted = useHasMounted()
  const pathname = usePathname()
  const prevPathname = useRef(headerIcons[0])

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname
    }
    return () => {
      prevPathname.current = ""
    }
  }, [pathname])

  if (!hasMounted) return null
  return <span {...props}>{chosenEmoji}</span>
}
