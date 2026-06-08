"use client";

import { Crown, Edit, MoreHorizontal, Trash2, UserCog, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import type { Role } from "@/types/role";

type RoleListProps = {
  roles: Role[];
  isLoading?: boolean;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
};

export function RoleList({ roles, isLoading = false, onEdit, onDelete }: RoleListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Role permission matrix</CardTitle>
        <CardDescription>
          Roles group feature-action flags such as mark.view and mark.create.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {isLoading ? (
          <>
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </>
        ) : null}
        {!isLoading && roles.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">No roles yet.</p>
        ) : null}
        {!isLoading &&
          roles.map((role) => (
            <div
              key={role.id}
              className="grid gap-4 rounded-lg border p-4 lg:grid-cols-[1fr_auto]"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  {role.name === "Admin" ? (
                    <Crown className="size-4" />
                  ) : (
                    <UserCog className="size-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="font-medium">{role.name}</p>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {role.permissions.length > 0 ? (
                      role.permissions.map((permission) => (
                        <Badge
                          key={permission}
                          variant={permission.endsWith(".delete") ? "outline" : "secondary"}
                        >
                          {permission}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        No permissions selected
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 lg:justify-end">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="size-4" />
                  {role.permissions.length} flags
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Role actions">
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem onClick={() => onEdit(role)}>
                      <Edit />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => onDelete(role)}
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
  );
}
