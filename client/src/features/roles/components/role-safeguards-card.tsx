import { ShieldCheck } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function RoleSafeguardsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Role safeguards</CardTitle>
        <CardDescription>
          Delete flags require careful review before assignment.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-start gap-3">
        <ShieldCheck className="mt-1 size-5 text-emerald-600" />
        <p className="text-sm text-muted-foreground">
          Teacher can be configured with mark.view and mark.create without
          receiving mark.delete.
        </p>
      </CardContent>
    </Card>
  )
}
