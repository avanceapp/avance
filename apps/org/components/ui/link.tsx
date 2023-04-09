import Link, { Props as PrimitiveLinkProps } from "@/components/primitive/link"
import clsx from "clsx"

export default function UILink({ className, ...props }: PrimitiveLinkProps) {
  return <Link {...props} className={clsx("text-blue-500", className)} />
}
