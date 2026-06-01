import { CheckCircle2, ShieldAlert } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function PermissionGuideCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>How roles use flags</CardTitle>
        <CardDescription>
          Roles receive many flags; users inherit flags from their role.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 size-5 text-emerald-600" />
          <div>
            <p className="text-sm font-medium">Teacher example</p>
            <p className="text-sm text-muted-foreground">
              Teacher can use mark.view and mark.create.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-1 size-5 text-amber-600" />
          <div>
            <p className="text-sm font-medium">Delete access</p>
            <p className="text-sm text-muted-foreground">
              Flags ending in .delete should be assigned carefully.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
