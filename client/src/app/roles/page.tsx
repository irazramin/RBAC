"use client"

import { useMemo, useState } from "react"

import { AppShell } from "@/components/layout/app-shell"
import { initialPermissions, initialRoles, type Role } from "@/config/rbac"
import { RoleFormDialog, type RoleFormValues } from "@/features/roles/components/role-form-dialog"
import { RoleList } from "@/features/roles/components/role-list"
import { RoleSafeguardsCard } from "@/features/roles/components/role-safeguards-card"
import { RoleStats } from "@/features/roles/components/role-stats"
import { RolesPageHeader } from "@/features/roles/components/roles-page-header"

export default function RolesPage() {
  const [roles, setRoles] = useState(initialRoles)
  const [createOpen, setCreateOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)

  const privilegedCount = useMemo(
    () => roles.filter((role) => role.permissions.some((flag) => flag.endsWith(".delete"))).length,
    [roles]
  )

  function createRole(values: RoleFormValues) {
    const role: Role = {
      name: values.name,
      description: values.description || "Custom role for workspace access.",
      permissions: values.permissions,
    }

    setRoles((current) => [role, ...current])
    setCreateOpen(false)
  }

  function updateRole(values: RoleFormValues) {
    if (!editingRole) return

    setRoles((current) =>
      current.map((role) => {
        if (role.name !== editingRole.name) {
          return role
        }

        return {
          name: values.name,
          description: values.description || "Custom role for workspace access.",
          permissions: values.permissions,
        }
      })
    )
    setEditingRole(null)
  }

  function deleteRole(roleToDelete: Role) {
    setRoles((current) => current.filter((role) => role.name !== roleToDelete.name))
  }

  return (
    <AppShell pageTitle="Role">
      <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
        <RolesPageHeader onAdd={() => setCreateOpen(true)} />
        <RoleStats
          total={roles.length}
          privileged={privilegedCount}
          availableFlags={initialPermissions.length}
        />
        <RoleList roles={roles} onEdit={setEditingRole} onDelete={deleteRole} />
        <RoleSafeguardsCard />
        <RoleFormDialog
          mode="create"
          open={createOpen}
          onOpenChange={setCreateOpen}
          onSubmit={createRole}
        />
        <RoleFormDialog
          mode="edit"
          open={Boolean(editingRole)}
          role={editingRole}
          onOpenChange={(open) => {
            if (!open) setEditingRole(null)
          }}
          onSubmit={updateRole}
        />
      </div>
    </AppShell>
  )
}
