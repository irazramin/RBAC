import { Router } from "express";

import {
  createRoleHandler,
  deleteRoleHandler,
  getRoleHandler,
  listRolesHandler,
  updateRoleHandler,
} from "../controllers/roles.controller.js";
import { requireAuth } from "../middleware/require-auth.js";
import { validateBody, validateParams } from "../middleware/validate.js";
import {
  createRoleSchema,
  roleIdParamSchema,
  updateRoleSchema,
} from "../schemas/role.schema.js";

export const rolesRouter = Router();

rolesRouter.use(requireAuth);

rolesRouter.get("/", listRolesHandler);
rolesRouter.get("/:id", validateParams(roleIdParamSchema), getRoleHandler);
rolesRouter.post("/", validateBody(createRoleSchema), createRoleHandler);
rolesRouter.patch(
  "/:id",
  validateParams(roleIdParamSchema),
  validateBody(updateRoleSchema),
  updateRoleHandler,
);
rolesRouter.delete("/:id", validateParams(roleIdParamSchema), deleteRoleHandler);
