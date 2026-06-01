"use client"

import { Edit, MoreHorizontal, Trash2 } from "lucide-react"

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
import { Skeleton } from "@/components/ui/skeleton"
import type { Permission } from "@/types/permission"

type PermissionListProps = {
  permissions: Permission[]
  isLoading?: boolean
  onEdit: (permission: Permission) => void
  onDelete: (permission: Permission) => void
}

export function PermissionList({
  permissions,
  isLoading = false,
  onEdit,
  onDelete,
}: PermissionListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Permission list</CardTitle>
        <CardDescription>
          Each row is one flag that can be assigned to roles.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-lg border">
          <div className="grid grid-cols-[1fr_140px_120px_48px] gap-3 border-b bg-muted/40 px-4 py-3 text-sm font-medium text-muted-foreground">
            <span>Permission</span>
            <span className="hidden sm:block">Feature</span>
            <span className="hidden sm:block">Action</span>
            <span className="sr-only">Actions</span>
          </div>
          <div className="divide-y">
            {isLoading ? (
              <div className="space-y-3 p-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : null}
            {!isLoading && permissions.length === 0 ? (
              <p className="p-6 text-center text-sm text-muted-foreground">
                No permissions yet. Add your first permission flag.
              </p>
            ) : null}
            {!isLoading &&
              permissions.map((permission) => (
              <div
                key={permission.flag}
                className="grid grid-cols-[1fr_auto] gap-3 px-4 py-3 sm:grid-cols-[1fr_140px_120px_48px] sm:items-center"
              >
                <div className="min-w-0">
                  <p className="font-mono text-sm font-medium text-foreground">
                    {permission.flag}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {permission.description}
                  </p>
                  <div className="mt-2 flex gap-2 sm:hidden">
                    <Badge variant="secondary">{permission.feature}</Badge>
                    <Badge
                      variant={permission.action === "delete" ? "outline" : "secondary"}
                    >
                      {permission.action}
                    </Badge>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <Badge variant="secondary">{permission.feature}</Badge>
                </div>
                <div className="hidden sm:block">
                  <Badge
                    variant={permission.action === "delete" ? "outline" : "secondary"}
                  >
                    {permission.action}
                  </Badge>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Permission actions">
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem onClick={() => onEdit(permission)}>
                      <Edit />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => onDelete(permission)}
                    >
                      <Trash2 />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
