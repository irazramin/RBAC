import { eq } from "drizzle-orm";

import { db } from "../db/index.js";
import { permissions } from "../db/schema/permissions.js";
import { rolePermissions, userRoles } from "../db/schema/roles.js";

export async function getPermissionsForUser(userId: string): Promise<string[]> {
  const rows = await db
    .select({ flag: permissions.flag })
    .from(userRoles)
    .innerJoin(rolePermissions, eq(userRoles.roleId, rolePermissions.roleId))
    .innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(eq(userRoles.userId, userId));

  return [...new Set(rows.map((row) => row.flag))];
}