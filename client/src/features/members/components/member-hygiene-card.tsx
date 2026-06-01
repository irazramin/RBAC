import { ShieldCheck } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function MemberHygieneCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Access hygiene</CardTitle>
        <CardDescription>
          Members with sensitive access are reviewed every 30 days.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-start gap-3">
        <span className="mt-1 flex size-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
          <ShieldCheck className="size-4" />
        </span>
        <p className="text-sm text-muted-foreground">
          92% of privileged members have completed their current access review.
        </p>
      </CardContent>
    </Card>
  )
}
