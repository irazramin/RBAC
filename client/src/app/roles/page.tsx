"use client";

import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { RoleFormDialog, type RoleFormValues } from "@/features/roles/components/role-form-dialog";
import { RoleList } from "@/features/roles/components/role-list";
import { RoleSafeguardsCard } from "@/features/roles/components/role-safeguards-card";
import { RoleStats } from "@/features/roles/components/role-stats";
import { RolesPageHeader } from "@/features/roles/components/roles-page-header";
import { usePermissions } from "@/hooks/api/use-permissions";
import {
  useCreateRole,
  useDeleteRole,
  useRoles,
  useUpdateRole,
} from "@/hooks/api/use-roles";
import type { Role } from "@/types/role";

export default function RolesPage() {
  const { data: roles = [], isLoading, isError, error } = useRoles();
  const { data: allPermissions = [] } = usePermissions();
  const createRole = useCreateRole();
  const updateRole = useUpdateRole();
  const deleteRole = useDeleteRole();

  const [createOpen, setCreateOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const privilegedCount = useMemo(
    () => roles.filter((role) => role.permissions.some((flag) => flag.endsWith(".delete"))).length,
    [roles],
  );

  async function handleCreate(values: RoleFormValues) {
    setFormError(null);

    try {
      await createRole.mutateAsync(values);
      setCreateOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to create role");
    }
  }

  async function handleUpdate(values: RoleFormValues) {
    if (!editingRole) return;

    setFormError(null);

    try {
      await updateRole.mutateAsync({ id: editingRole.id, input: values });
      setEditingRole(null);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to update role");
    }
  }

  async function handleDelete(roleToDelete: Role) {
    try {
      await deleteRole.mutateAsync(roleToDelete.id);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : "Failed to delete role");
    }
  }

  return (
    <AppShell pageTitle="Role">
      <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
        <RolesPageHeader onAdd={() => setCreateOpen(true)} />

        {isError ? (
          <p className="text-sm text-destructive">
            {error instanceof Error ? error.message : "Failed to load roles"}
          </p>
        ) : null}

        <RoleStats
          total={roles.length}
          privileged={privilegedCount}
          availableFlags={allPermissions.length}
        />

        <RoleList
          roles={roles}
          isLoading={isLoading}
          onEdit={setEditingRole}
          onDelete={handleDelete}
        />

        <RoleSafeguardsCard />

        <RoleFormDialog
          mode="create"
          open={createOpen}
          availablePermissions={allPermissions}
          error={formError}
          isSubmitting={createRole.isPending}
          onOpenChange={(open) => {
            setCreateOpen(open);
            if (!open) setFormError(null);
          }}
          onSubmit={handleCreate}
        />
        <RoleFormDialog
          mode="edit"
          open={Boolean(editingRole)}
          role={editingRole}
          availablePermissions={allPermissions}
          error={formError}
          isSubmitting={updateRole.isPending}
          onOpenChange={(open) => {
            if (!open) {
              setEditingRole(null);
              setFormError(null);
            }
          }}
          onSubmit={handleUpdate}
        />
      </div>
    </AppShell>
  );
}
