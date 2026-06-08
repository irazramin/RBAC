import { z } from "zod";

export const createRoleSchema = z.object({
  name: z.string().trim().min(1, "Role name is required").max(100),
  description: z.string().trim().min(1, "Description is required").max(500),
  permissions: z.array(z.string().trim().min(1)).default([]),
});

export const updateRoleSchema = createRoleSchema;

export const roleIdParamSchema = z.object({
  id: z.string().uuid("Invalid role id"),
});

export type CreateRoleInput = z.infer<typeof createRoleSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
