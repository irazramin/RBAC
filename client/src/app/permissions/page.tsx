"use client";

import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { PermissionFormDialog } from "@/features/permissions/components/permission-form-dialog";
import { PermissionGuideCard } from "@/features/permissions/components/permission-guide-card";
import { PermissionList } from "@/features/permissions/components/permission-list";
import { PermissionStats } from "@/features/permissions/components/permission-stats";
import { PermissionsPageHeader } from "@/features/permissions/components/permissions-page-header";
import {
  useCreatePermission,
  useDeletePermission,
  usePermissions,
  useUpdatePermission,
} from "@/hooks/api/use-permissions";
import type { Permission, PermissionAction } from "@/types/permission";

type PermissionFormValues = {
  feature: string;
  action: PermissionAction;
  description: string;
};

export default function PermissionsPage() {
  const { data: permissions = [], isLoading, isError, error } = usePermissions();
  const createPermission = useCreatePermission();
  const updatePermission = useUpdatePermission();
  const deletePermission = useDeletePermission();

  const [createOpen, setCreateOpen] = useState(false);
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const featureCount = useMemo(
    () => new Set(permissions.map((permission) => permission.feature)).size,
    [permissions],
  );
  const deleteCount = useMemo(
    () => permissions.filter((permission) => permission.action === "delete").length,
    [permissions],
  );

  async function handleCreate(values: PermissionFormValues) {
    setFormError(null);

    try {
      await createPermission.mutateAsync(values);
      setCreateOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to create permission");
    }
  }

  async function handleUpdate(values: PermissionFormValues) {
    if (!editingPermission) return;

    setFormError(null);

    try {
      await updatePermission.mutateAsync({ id: editingPermission.id, input: values });
      setEditingPermission(null);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to update permission");
    }
  }

  async function handleDelete(permissionToDelete: Permission) {
    try {
      await deletePermission.mutateAsync(permissionToDelete.id);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : "Failed to delete permission");
    }
  }

  return (
    <AppShell pageTitle="Permissions">
      <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
        <PermissionsPageHeader onAdd={() => setCreateOpen(true)} />

        {isError ? (
          <p className="text-sm text-destructive">
            {error instanceof Error ? error.message : "Failed to load permissions"}
          </p>
        ) : null}

        <PermissionStats
          total={permissions.length}
          features={featureCount}
          deleteFlags={deleteCount}
        />

        <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <PermissionList
            permissions={permissions}
            isLoading={isLoading}
            onEdit={setEditingPermission}
            onDelete={handleDelete}
          />
          <PermissionGuideCard />
        </section>

        <PermissionFormDialog
          mode="create"
          open={createOpen}
          error={formError}
          isSubmitting={createPermission.isPending}
          onOpenChange={(open) => {
            setCreateOpen(open);
            if (!open) setFormError(null);
          }}
          onSubmit={handleCreate}
        />
        <PermissionFormDialog
          mode="edit"
          open={Boolean(editingPermission)}
          permission={editingPermission}
          error={formError}
          isSubmitting={updatePermission.isPending}
          onOpenChange={(open) => {
            if (!open) {
              setEditingPermission(null);
              setFormError(null);
            }
          }}
          onSubmit={handleUpdate}
        />
      </div>
    </AppShell>
  );
}
