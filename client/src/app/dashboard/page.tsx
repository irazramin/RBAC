import { AppShell } from "@/components/layout/app-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Activity, ArrowUpRight, Clock3, FileCheck2, UserPlus } from "lucide-react"

const stats = [
  {
    label: "Pending requests",
    value: "24",
    detail: "8 require owner review",
  },
  {
    label: "Approved today",
    value: "137",
    detail: "+18% from yesterday",
  },
  {
    label: "Active members",
    value: "1,284",
    detail: "42 joined this month",
  },
  {
    label: "Policy coverage",
    value: "96%",
    detail: "4 apps need rules",
  },
]

const requests = [
  {
    name: "Maya Patel",
    resource: "Production database",
    status: "High risk",
    time: "12 min ago",
  },
  {
    name: "Ethan Brooks",
    resource: "Billing dashboard",
    status: "Manager approved",
    time: "28 min ago",
  },
  {
    name: "Nora Lee",
    resource: "Analytics warehouse",
    status: "Waiting",
    time: "44 min ago",
  },
]

export default function Page() {
  return (
    <AppShell pageTitle="Access dashboard">
        <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Access control
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-normal">
                Dashboard
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline">
                <FileCheck2 />
                Export
              </Button>
              <Button>
                <UserPlus />
                Invite member
              </Button>
            </div>
          </div>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="pb-2">
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle className="text-3xl">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{stat.detail}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
            <Card id="requests">
              <CardHeader className="flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Access requests</CardTitle>
                  <CardDescription>
                    Review requests that need a decision.
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  View all
                  <ArrowUpRight />
                </Button>
              </CardHeader>
              <CardContent className="grid gap-3">
                {requests.map((request) => (
                  <div
                    key={`${request.name}-${request.resource}`}
                    className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{request.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {request.resource}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          request.status === "High risk" ? "outline" : "secondary"
                        }
                      >
                        {request.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {request.time}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card id="activity">
              <CardHeader>
                <CardTitle>Audit pulse</CardTitle>
                <CardDescription>
                  Latest permission events across connected apps.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex size-8 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                    <Activity className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Policy rule updated</p>
                    <p className="text-sm text-muted-foreground">
                      Finance apps now require quarterly review.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex size-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Clock3 className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Timed access expiring</p>
                    <p className="text-sm text-muted-foreground">
                      17 grants expire in the next 24 hours.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
    </AppShell>
  )
}
