"use client";

import { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Permission } from "@/types/permission";
import type { Role } from "@/types/role";

export type RoleFormValues = {
  name: string;
  description: string;
  permissions: string[];
};

type RoleFormDialogProps = {
  mode: "create" | "edit";
  open: boolean;
  role?: Role | null;
  availablePermissions: Permission[];
  error?: string | null;
  isSubmitting?: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: RoleFormValues) => void;
};

export function RoleFormDialog({
  mode,
  open,
  role,
  availablePermissions,
  error,
  isSubmitting = false,
  onOpenChange,
  onSubmit,
}: RoleFormDialogProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const selectedPermissions = formData.getAll("permissions").map(String);

    if (!name) return;

    onSubmit({ name, description, permissions: selectedPermissions });
    event.currentTarget.reset();
  }

  const isEdit = mode === "edit";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit role" : "Create role"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this role and its permission flags."
              : "Select multiple permission flags for this role."}
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-role-name`}>Role name</Label>
            <Input
              id={`${mode}-role-name`}
              name="name"
              placeholder="Teacher"
              defaultValue={role?.name ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-role-description`}>Description</Label>
            <Input
              id={`${mode}-role-description`}
              name="description"
              placeholder="Can manage student marks."
              defaultValue={role?.description ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label>Permissions</Label>
            <div className="grid max-h-72 gap-2 overflow-auto rounded-lg border p-3 sm:grid-cols-2">
              {availablePermissions.length === 0 ? (
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  No permissions in the database. Create permissions first.
                </p>
              ) : (
                availablePermissions.map((permission) => (
                  <label
                    key={permission.id}
                    className="flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm hover:bg-muted/50"
                  >
                    <input
                      name="permissions"
                      type="checkbox"
                      value={permission.flag}
                      defaultChecked={role?.permissions.includes(permission.flag)}
                      className="mt-1"
                    />
                    <span>
                      <span className="block font-medium">{permission.flag}</span>
                      <span className="block text-muted-foreground">
                        {permission.description}
                      </span>
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : isEdit ? "Save changes" : "Create role"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
