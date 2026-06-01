import { Mail, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

type MembersPageHeaderProps = {
  onAdd: () => void
}

export function MembersPageHeader({ onAdd }: MembersPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Directory</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-normal">Members</h1>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline">
          <Mail />
          Invite by email
        </Button>
        <Button onClick={onAdd}>
          <Plus />
          Add member
        </Button>
      </div>
    </div>
  )
}
