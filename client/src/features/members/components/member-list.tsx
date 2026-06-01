import { Edit, MoreHorizontal, Search, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type Member = {
  name: string
  email: string
  role: string
  status: "Active" | "Pending"
  access: string
}

type MemberListProps = {
  members: Member[]
  onEdit: (member: Member) => void
  onDelete: (member: Member) => void
}

export function MemberList({ members, onEdit, onDelete }: MemberListProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>Team directory</CardTitle>
          <CardDescription>Review members, roles, and current access.</CardDescription>
        </div>
        <Button variant="outline" size="sm">
          <Search />
          Search
        </Button>
      </CardHeader>
      <CardContent className="grid gap-3">
        {members.map((member) => (
          <div
            key={member.email}
            className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-muted font-semibold">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div className="min-w-0">
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.email}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary">{member.role}</Badge>
              <Badge variant={member.status === "Active" ? "success" : "outline"}>
                {member.status}
              </Badge>
              <span className="text-sm text-muted-foreground">{member.access}</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Member actions">
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem onClick={() => onEdit(member)}>
                    <Edit />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => onDelete(member)}
                  >
                    <Trash2 />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
