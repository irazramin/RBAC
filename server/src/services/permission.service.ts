import { db } from "../db/index.js"
import { rolePermissions, userRoles } from "../db/schema/roles.js"
import { permissions } from "../db/schema/permissions.js"
import { eq } from "drizzle-orm"
export const getPermissionsForUser = async (userId: string) => {
    const permissionList = await db.select().from(userRoles).
    innerJoin(rolePermissions, eq(userRoles.roleId, rolePermissions.roleId)).
    innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(eq(userRoles.userId, userId))
    return permissionList
}