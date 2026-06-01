import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type PermissionStatsProps = {
  total: number
  features: number
  deleteFlags: number
}

export function PermissionStats({
  total,
  features,
  deleteFlags,
}: PermissionStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Total flags</CardDescription>
          <CardTitle className="text-3xl">{total}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Action-level permissions</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Features</CardDescription>
          <CardTitle className="text-3xl">{features}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Used for flag naming</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Delete flags</CardDescription>
          <CardTitle className="text-3xl">{deleteFlags}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Sensitive destructive access</p>
        </CardContent>
      </Card>
    </section>
  )
}
