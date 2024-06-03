import { Link } from "@/navigation"

export type Props = Parameters<typeof Link>[0]
export default function PrimitiveLink(props: Props) {
  return <Link {...props} />
}
