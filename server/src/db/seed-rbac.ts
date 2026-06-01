import { eq } from "drizzle-orm";

import { db } from "./index.js";
import { permissions } from "./schema/permissions.js";
import { rolePermissions, roles } from "./schema/roles.js";

const seedPermissions = [
  {
    feature: "Mark",
    action: "view",
    flag: "mark.view",
    description: "Can see student marks.",
  },
  {
    feature: "Mark",
    action: "create",
    flag: "mark.create",
    description: "Can create marks.",
  },
  {
    feature: "Mark",
    action: "delete",
    flag: "mark.delete",
    description: "Can delete marks.",
  },
  {
    feature: "User",
    action: "view",
    flag: "user.view",
    description: "Can see users.",
  },
  {
    feature: "User",
    action: "create",
    flag: "user.create",
    description: "Can create users.",
  },
  {
    feature: "User",
    action: "edit",
    flag: "user.edit",
    description: "Can edit users.",
  },
  {
    feature: "User",
    action: "delete",
    flag: "user.delete",
    description: "Can delete users.",
  },
] as const;

const seedRoles = [
  {
    name: "Admin",
    description: "Can manage users and marks.",
    permissionFlags: [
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
    permissionFlags: ["mark.view", "mark.create"],
  },
  {
    name: "Student",
    description: "Can view own marks.",
    permissionFlags: ["mark.view"],
  },
] as const;

export async function seedRbac(): Promise<void> {
  for (const permission of seedPermissions) {
    const existing = await db.query.permissions.findFirst({
      where: eq(permissions.flag, permission.flag),
    });

    if (!existing) {
      await db.insert(permissions).values(permission);
    }
  }

  const allPermissions = await db.select().from(permissions);
  const permissionByFlag = new Map(allPermissions.map((row) => [row.flag, row.id]));

  for (const role of seedRoles) {
    let roleRow = await db.query.roles.findFirst({
      where: eq(roles.name, role.name),
    });

    if (!roleRow) {
      const [created] = await db
        .insert(roles)
        .values({
          name: role.name,
          description: role.description,
        })
        .returning();
      roleRow = created;
    }

    if (!roleRow) {
      continue;
    }

    for (const flag of role.permissionFlags) {
      const permissionId = permissionByFlag.get(flag);
      if (!permissionId) {
        continue;
      }

      await db
        .insert(rolePermissions)
        .values({
          roleId: roleRow.id,
          permissionId,
        })
        .onConflictDoNothing();
    }
  }
}
