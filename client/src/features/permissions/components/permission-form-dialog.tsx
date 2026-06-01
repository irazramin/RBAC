"use client"

import { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { permissionActions } from "@/config/rbac"
import type { Permission, PermissionAction } from "@/types/permission"

type PermissionFormValues = {
  feature: string
  action: PermissionAction
  description: string
}

type PermissionFormDialogProps = {
  mode: "create" | "edit"
  open: boolean
  permission?: Permission | null
  error?: string | null
  isSubmitting?: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: PermissionFormValues) => void
}

export function PermissionFormDialog({
  mode,
  open,
  permission,
  error,
  isSubmitting = false,
  onOpenChange,
  onSubmit,
}: PermissionFormDialogProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const feature = String(formData.get("feature") ?? "").trim()
    const action = String(formData.get("action") ?? "view") as PermissionAction
    const description = String(formData.get("description") ?? "").trim()

    if (!feature || !permissionActions.includes(action)) return

    onSubmit({ feature, action, description })
    event.currentTarget.reset()
  }

  const isEdit = mode === "edit"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit permission" : "Add permission"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the feature, action, or description for this flag."
              : "Create feature-action flags such as mark.view or mark.create."}
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-permission-feature`}>Feature</Label>
            <Input
              id={`${mode}-permission-feature`}
              name="feature"
              placeholder="Mark"
              defaultValue={permission?.feature ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-permission-action`}>Action</Label>
            <select
              id={`${mode}-permission-action`}
              name="action"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
              defaultValue={permission?.action ?? "view"}
            >
              {permissionActions.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-permission-description`}>Description</Label>
            <Input
              id={`${mode}-permission-description`}
              name="description"
              placeholder="Can create marks."
              defaultValue={permission?.description ?? ""}
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : isEdit ? "Save changes" : "Add permission"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
