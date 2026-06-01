import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type MemberStatsProps = {
  total: number
  pending: number
  admins: number
}

export function MemberStats({ total, pending, admins }: MemberStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Total members</CardDescription>
          <CardTitle className="text-3xl">{total}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Frontend preview data</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Pending invites</CardDescription>
          <CardTitle className="text-3xl">{pending}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Waiting for acceptance</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Admin users</CardDescription>
          <CardTitle className="text-3xl">{admins}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Full permission access</p>
        </CardContent>
      </Card>
    </section>
  )
}
