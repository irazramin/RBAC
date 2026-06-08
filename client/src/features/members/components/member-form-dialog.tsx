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
import type { Member } from "@/features/members/components/member-list"
import { useRoles } from "@/hooks/api/use-roles"

export type MemberFormValues = {
  name: string
  email: string
  role: string
}

type MemberFormDialogProps = {
  mode: "create" | "edit"
  open: boolean
  member?: Member | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: MemberFormValues) => void
}

export function MemberFormDialog({
  mode,
  open,
  member,
  onOpenChange,
  onSubmit,
}: MemberFormDialogProps) {
  const { data: roles = [] } = useRoles()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const role = String(formData.get("role") ?? "Student").trim()

    if (!name || !email) return

    onSubmit({ name, email, role })
    event.currentTarget.reset()
  }

  const isEdit = mode === "edit"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit member" : "Add member"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update member details and role assignment."
              : "Assign a role so the member inherits its permission flags."}
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-member-name`}>Name</Label>
            <Input
              id={`${mode}-member-name`}
              name="name"
              placeholder="Alex Morgan"
              defaultValue={member?.name ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-member-email`}>Email</Label>
            <Input
              id={`${mode}-member-email`}
              name="email"
              type="email"
              placeholder="alex@company.com"
              defaultValue={member?.email ?? ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${mode}-member-role`}>Role</Label>
            <select
              id={`${mode}-member-role`}
              name="role"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
              defaultValue={member?.role ?? "Student"}
            >
              {roles.map((role) => (
                <option key={role.id} value={role.name}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
          <DialogFooter>
            <Button type="submit">{isEdit ? "Save changes" : "Add member"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
