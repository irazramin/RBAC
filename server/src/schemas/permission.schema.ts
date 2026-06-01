import { z } from "zod";

export const permissionActionSchema = z.enum(["view", "create", "edit", "delete"]);

export const createPermissionSchema = z.object({
  feature: z.string().trim().min(1, "Feature is required").max(100),
  action: permissionActionSchema,
  description: z.string().trim().min(1, "Description is required").max(500),
});

export const updatePermissionSchema = createPermissionSchema;

export const permissionIdParamSchema = z.object({
  id: z.string().uuid("Invalid permission id"),
});

export type CreatePermissionInput = z.infer<typeof createPermissionSchema>;
export type UpdatePermissionInput = z.infer<typeof updatePermissionSchema>;
