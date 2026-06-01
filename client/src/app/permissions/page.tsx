"use client"

import { useMemo, useState } from "react"

import { AppShell } from "@/components/layout/app-shell"
import {
  createPermissionFlag,
  initialPermissions,
  type Permission,
  type PermissionAction,
} from "@/config/rbac"
import { PermissionFormDialog } from "@/features/permissions/components/permission-form-dialog"
import { PermissionGuideCard } from "@/features/permissions/components/permission-guide-card"
import { PermissionList } from "@/features/permissions/components/permission-list"
import { PermissionStats } from "@/features/permissions/components/permission-stats"
import { PermissionsPageHeader } from "@/features/permissions/components/permissions-page-header"

type PermissionFormValues = {
  feature: string
  action: PermissionAction
  description: string
}

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState(initialPermissions)
  const [createOpen, setCreateOpen] = useState(false)
  const [editingPermission, setEditingPermission] = useState<Permission | null>(
    null
  )

  const featureCount = useMemo(
    () => new Set(permissions.map((permission) => permission.feature)).size,
    [permissions]
  )
  const deleteCount = useMemo(
    () => permissions.filter((permission) => permission.action === "delete").length,
    [permissions]
  )

  function createPermission(values: PermissionFormValues) {
    const flag = createPermissionFlag(values.feature, values.action)

    setPermissions((current) => {
      if (current.some((permission) => permission.flag === flag)) {
        return current
      }

      return [
        {
          id: flag,
          feature: values.feature,
          action: values.action,
          flag,
          description:
            values.description ||
            `Can ${values.action} ${values.feature.toLowerCase()}.`,
        },
        ...current,
      ]
    })
    setCreateOpen(false)
  }

  function updatePermission(values: PermissionFormValues) {
    if (!editingPermission) return

    const flag = createPermissionFlag(values.feature, values.action)

    setPermissions((current) =>
      current.map((permission) => {
        if (permission.id !== editingPermission.id) {
          return permission
        }

        return {
          id: flag,
          feature: values.feature,
          action: values.action,
          flag,
          description:
            values.description ||
            `Can ${values.action} ${values.feature.toLowerCase()}.`,
        }
      })
    )
    setEditingPermission(null)
  }

  function deletePermission(permissionToDelete: Permission) {
    setPermissions((current) =>
      current.filter((permission) => permission.id !== permissionToDelete.id)
    )
  }

  return (
    <AppShell pageTitle="Permissions">
      <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
        <PermissionsPageHeader onAdd={() => setCreateOpen(true)} />

        <PermissionStats
          total={permissions.length}
          features={featureCount}
          deleteFlags={deleteCount}
        />

        <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <PermissionList
            permissions={permissions}
            onEdit={setEditingPermission}
            onDelete={deletePermission}
          />
          <PermissionGuideCard />
        </section>

        <PermissionFormDialog
          mode="create"
          open={createOpen}
          onOpenChange={setCreateOpen}
          onSubmit={createPermission}
        />
        <PermissionFormDialog
          mode="edit"
          open={Boolean(editingPermission)}
          permission={editingPermission}
          onOpenChange={(open) => {
            if (!open) setEditingPermission(null)
          }}
          onSubmit={updatePermission}
        />
      </div>
    </AppShell>
  )
}
