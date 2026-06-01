import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

type PermissionsPageHeaderProps = {
  onAdd: () => void
}

export function PermissionsPageHeader({ onAdd }: PermissionsPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Feature flags</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-normal">
          Permissions
        </h1>
      </div>
      <Button onClick={onAdd}>
        <Plus />
        Add permission
      </Button>
    </div>
  )
}
