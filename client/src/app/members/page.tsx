"use client"

import { useMemo, useState } from "react"

import { AppShell } from "@/components/layout/app-shell"
import { MemberFormDialog, type MemberFormValues } from "@/features/members/components/member-form-dialog"
import { MemberHygieneCard } from "@/features/members/components/member-hygiene-card"
import { MemberList, type Member } from "@/features/members/components/member-list"
import { MemberStats } from "@/features/members/components/member-stats"
import { MembersPageHeader } from "@/features/members/components/members-page-header"
import { useRoles } from "@/hooks/api/use-roles"

const initialMembers: Member[] = [
  { name: "Jane Cooper", email: "jane@permission.app", role: "Admin", status: "Active", access: "7 permissions" },
  { name: "Maya Patel", email: "maya@school.app", role: "Teacher", status: "Active", access: "2 permissions" },
  { name: "Ethan Brooks", email: "ethan@school.app", role: "Teacher", status: "Pending", access: "2 permissions" },
  { name: "Nora Lee", email: "nora@school.app", role: "Student", status: "Active", access: "1 permission" },
]

export default function MembersPage() {
  const { data: roles = [] } = useRoles()
  const [members, setMembers] = useState(initialMembers)
  const [createOpen, setCreateOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)

  const adminCount = useMemo(
    () => members.filter((member) => member.role === "Admin").length,
    [members]
  )
  const pendingCount = useMemo(
    () => members.filter((member) => member.status === "Pending").length,
    [members]
  )

  function addMember(values: MemberFormValues) {
    const selectedRole = roles.find((role) => role.name === values.role)

    setMembers((current) => [
      {
        name: values.name,
        email: values.email,
        role: values.role || "Student",
        status: "Pending",
        access: `${selectedRole?.permissions.length ?? 0} permissions`,
      },
      ...current,
    ])
    setCreateOpen(false)
  }

  function updateMember(values: MemberFormValues) {
    if (!editingMember) return

    const selectedRole = roles.find((role) => role.name === values.role)

    setMembers((current) =>
      current.map((member) => {
        if (member.email !== editingMember.email) {
          return member
        }

        return {
          ...member,
          name: values.name,
          email: values.email,
          role: values.role,
          access: `${selectedRole?.permissions.length ?? 0} permissions`,
        }
      })
    )
    setEditingMember(null)
  }

  function deleteMember(memberToDelete: Member) {
    setMembers((current) =>
      current.filter((member) => member.email !== memberToDelete.email)
    )
  }

  return (
    <AppShell pageTitle="Members">
      <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
        <MembersPageHeader onAdd={() => setCreateOpen(true)} />
        <MemberStats
          total={members.length}
          pending={pendingCount}
          admins={adminCount}
        />
        <MemberList
          members={members}
          onEdit={setEditingMember}
          onDelete={deleteMember}
        />
        <MemberHygieneCard />
        <MemberFormDialog
          mode="create"
          open={createOpen}
          onOpenChange={setCreateOpen}
          onSubmit={addMember}
        />
        <MemberFormDialog
          mode="edit"
          open={Boolean(editingMember)}
          member={editingMember}
          onOpenChange={(open) => {
            if (!open) setEditingMember(null)
          }}
          onSubmit={updateMember}
        />
      </div>
    </AppShell>
  )
}
