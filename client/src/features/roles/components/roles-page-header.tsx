import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

type RolesPageHeaderProps = {
  onAdd: () => void
}

export function RolesPageHeader({ onAdd }: RolesPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">
          Role-based access
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-normal">Role</h1>
      </div>
      <Button onClick={onAdd}>
        <Plus />
        Create role
      </Button>
    </div>
  )
}
