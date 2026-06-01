import { asc, eq } from "drizzle-orm";

import { db } from "../db/index.js";
import { permissions, type PermissionRow } from "../db/schema/permissions.js";
import { rolePermissions, userRoles } from "../db/schema/roles.js";
import type {
  CreatePermissionInput,
  UpdatePermissionInput,
} from "../schemas/permission.schema.js";
import { AppError } from "../types/errors.js";
import type { Permission, PermissionAction } from "../types/permission.js";
import { createPermissionFlag } from "../utils/permission-flag.js";

function rowToPermission(row: PermissionRow): Permission {
  return {
    id: row.id,
    feature: row.feature,
    action: row.action as PermissionAction,
    flag: row.flag,
    description: row.description,
  };
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: string }).code === "23505"
  );
}

export async function getPermissionsForUser(userId: string): Promise<string[]> {
  const rows = await db
    .select({ flag: permissions.flag })
    .from(userRoles)
    .innerJoin(rolePermissions, eq(userRoles.roleId, rolePermissions.roleId))
    .innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(eq(userRoles.userId, userId));

  return [...new Set(rows.map((row) => row.flag))];
}

export async function listPermissions(): Promise<Permission[]> {
  const rows = await db
    .select()
    .from(permissions)
    .orderBy(asc(permissions.feature), asc(permissions.action));

  return rows.map(rowToPermission);
}

export async function getPermissionById(id: string): Promise<Permission | undefined> {
  const row = await db.query.permissions.findFirst({
    where: eq(permissions.id, id),
  });

  return row ? rowToPermission(row) : undefined;
}

export async function createPermission(input: CreatePermissionInput): Promise<Permission> {
  const feature = input.feature.trim();
  const flag = createPermissionFlag(feature, input.action);

  try {
    const [created] = await db
      .insert(permissions)
      .values({
        feature,
        action: input.action,
        flag,
        description: input.description.trim(),
      })
      .returning();

    if (!created) {
      throw new AppError(500, "Failed to create permission");
    }

    return rowToPermission(created);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError(409, `Permission "${flag}" already exists`);
    }

    throw error;
  }
}

export async function updatePermission(
  id: string,
  input: UpdatePermissionInput,
): Promise<Permission> {
  const existing = await getPermissionById(id);

  if (!existing) {
    throw new AppError(404, "Permission not found");
  }

  const feature = input.feature.trim();
  const flag = createPermissionFlag(feature, input.action);

  try {
    const [updated] = await db
      .update(permissions)
      .set({
        feature,
        action: input.action,
        flag,
        description: input.description.trim(),
        updatedAt: new Date(),
      })
      .where(eq(permissions.id, id))
      .returning();

    if (!updated) {
      throw new AppError(404, "Permission not found");
    }

    return rowToPermission(updated);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError(409, `Permission "${flag}" already exists`);
    }

    throw error;
  }
}

export async function deletePermission(id: string): Promise<void> {
  const [deleted] = await db
    .delete(permissions)
    .where(eq(permissions.id, id))
    .returning({ id: permissions.id });

  if (!deleted) {
    throw new AppError(404, "Permission not found");
  }
}
