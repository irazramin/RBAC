import { asc, eq, inArray } from "drizzle-orm";

import { db } from "../db/index.js";
import { permissions } from "../db/schema/permissions.js";
import { rolePermissions, roles, type RoleRow } from "../db/schema/roles.js";
import type { CreateRoleInput, UpdateRoleInput } from "../schemas/role.schema.js";
import { AppError } from "../types/errors.js";
import type { Role } from "../types/role.js";

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: string }).code === "23505"
  );
}

async function getPermissionIdsByFlags(flags: string[]): Promise<string[]> {
  if (flags.length === 0) {
    return [];
  }

  const uniqueFlags = [...new Set(flags)];
  const rows = await db
    .select({ id: permissions.id, flag: permissions.flag })
    .from(permissions)
    .where(inArray(permissions.flag, uniqueFlags));

  if (rows.length !== uniqueFlags.length) {
    const found = new Set(rows.map((row) => row.flag));
    const missing = uniqueFlags.filter((flag) => !found.has(flag));
    throw new AppError(400, `Unknown permission flags: ${missing.join(", ")}`);
  }

  return rows.map((row) => row.id);
}

async function getRolePermissionFlags(roleId: string): Promise<string[]> {
  const rows = await db
    .select({ flag: permissions.flag })
    .from(rolePermissions)
    .innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(eq(rolePermissions.roleId, roleId));

  return rows.map((row) => row.flag);
}

function rowToRole(row: RoleRow, permissionFlags: string[]): Role {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    permissions: permissionFlags,
  };
}

export async function listRoles(): Promise<Role[]> {
  const roleRows = await db.select().from(roles).orderBy(asc(roles.name));

  return Promise.all(
    roleRows.map(async (row) => rowToRole(row, await getRolePermissionFlags(row.id))),
  );
}

export async function getRoleById(id: string): Promise<Role | undefined> {
  const row = await db.query.roles.findFirst({
    where: eq(roles.id, id),
  });

  if (!row) {
    return undefined;
  }

  return rowToRole(row, await getRolePermissionFlags(row.id));
}

async function replaceRolePermissions(roleId: string, flags: string[]): Promise<void> {
  await db.delete(rolePermissions).where(eq(rolePermissions.roleId, roleId));

  const permissionIds = await getPermissionIdsByFlags(flags);

  if (permissionIds.length === 0) {
    return;
  }

  await db.insert(rolePermissions).values(
    permissionIds.map((permissionId) => ({
      roleId,
      permissionId,
    })),
  );
}

export async function createRole(input: CreateRoleInput): Promise<Role> {
  try {
    const [created] = await db
      .insert(roles)
      .values({
        name: input.name.trim(),
        description: input.description.trim(),
      })
      .returning();

    if (!created) {
      throw new AppError(500, "Failed to create role");
    }

    await replaceRolePermissions(created.id, input.permissions);

    return rowToRole(created, input.permissions);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError(409, `Role "${input.name}" already exists`);
    }

    throw error;
  }
}

export async function updateRole(id: string, input: UpdateRoleInput): Promise<Role> {
  const existing = await getRoleById(id);

  if (!existing) {
    throw new AppError(404, "Role not found");
  }

  try {
    const [updated] = await db
      .update(roles)
      .set({
        name: input.name.trim(),
        description: input.description.trim(),
        updatedAt: new Date(),
      })
      .where(eq(roles.id, id))
      .returning();

    if (!updated) {
      throw new AppError(404, "Role not found");
    }

    await replaceRolePermissions(id, input.permissions);

    return rowToRole(updated, input.permissions);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError(409, `Role "${input.name}" already exists`);
    }

    throw error;
  }
}

export async function deleteRole(id: string): Promise<void> {
  const [deleted] = await db.delete(roles).where(eq(roles.id, id)).returning({ id: roles.id });

  if (!deleted) {
    throw new AppError(404, "Role not found");
  }
}
