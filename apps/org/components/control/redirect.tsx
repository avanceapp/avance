import { redirect } from "next/navigation"

export default function Redirect({ to }: { to: string }) {
  return redirect(to)
}
