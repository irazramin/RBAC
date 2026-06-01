import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type RoleStatsProps = {
  total: number
  privileged: number
  availableFlags: number
}

export function RoleStats({
  total,
  privileged,
  availableFlags,
}: RoleStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Total roles</CardDescription>
          <CardTitle className="text-3xl">{total}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Includes custom roles</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Roles with delete</CardDescription>
          <CardTitle className="text-3xl">{privileged}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Contain destructive flags</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Available flags</CardDescription>
          <CardTitle className="text-3xl">{availableFlags}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Can be assigned to roles</p>
        </CardContent>
      </Card>
    </section>
  )
}
