export type PermissionAction = "view" | "create" | "edit" | "delete"

export type Permission = {
  id: string
  feature: string
  action: PermissionAction
  flag: string
  description: string
}

export type Role = {
  name: string
  description: string
  permissions: string[]
}

export const permissionActions: PermissionAction[] = [
  "view",
  "create",
  "edit",
  "delete",
]

export const initialPermissions: Permission[] = [
  {
    id: "mark.view",
    feature: "Mark",
    action: "view",
    flag: "mark.view",
    description: "Can see student marks.",
  },
  {
    id: "mark.create",
    feature: "Mark",
    action: "create",
    flag: "mark.create",
    description: "Can create marks.",
  },
  {
    id: "mark.delete",
    feature: "Mark",
    action: "delete",
    flag: "mark.delete",
    description: "Can delete marks.",
  },
  {
    id: "user.view",
    feature: "User",
    action: "view",
    flag: "user.view",
    description: "Can see users.",
  },
  {
    id: "user.create",
    feature: "User",
    action: "create",
    flag: "user.create",
    description: "Can create users.",
  },
  {
    id: "user.edit",
    feature: "User",
    action: "edit",
    flag: "user.edit",
    description: "Can edit users.",
  },
  {
    id: "user.delete",
    feature: "User",
    action: "delete",
    flag: "user.delete",
    description: "Can delete users.",
  },
]

export const initialRoles: Role[] = [
  {
    name: "Admin",
    description: "Can manage users and marks.",
    permissions: [
      "mark.view",
      "mark.create",
      "mark.delete",
      "user.view",
      "user.create",
      "user.edit",
      "user.delete",
    ],
  },
  {
    name: "Teacher",
    description: "Can manage student marks.",
    permissions: ["mark.view", "mark.create"],
  },
  {
    name: "Student",
    description: "Can view own marks.",
    permissions: ["mark.view"],
  },
]

export const roleOptions = initialRoles.map((role) => role.name)

export function createPermissionFlag(feature: string, action: string) {
  return `${feature.trim().toLowerCase().replace(/\s+/g, "_")}.${action}`
}
