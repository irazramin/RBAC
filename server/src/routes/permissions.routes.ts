import { Router } from "express";

import {
  createPermissionHandler,
  deletePermissionHandler,
  getPermissionHandler,
  listPermissionsHandler,
  updatePermissionHandler,
} from "../controllers/permissions.controller.js";
import { requireAuth } from "../middleware/require-auth.js";
import { validateBody, validateParams } from "../middleware/validate.js";
import {
  createPermissionSchema,
  permissionIdParamSchema,
  updatePermissionSchema,
} from "../schemas/permission.schema.js";

export const permissionsRouter = Router();

permissionsRouter.use(requireAuth);

permissionsRouter.get("/", listPermissionsHandler);
permissionsRouter.get("/:id", validateParams(permissionIdParamSchema), getPermissionHandler);
permissionsRouter.post("/", validateBody(createPermissionSchema), createPermissionHandler);
permissionsRouter.patch(
  "/:id",
  validateParams(permissionIdParamSchema),
  validateBody(updatePermissionSchema),
  updatePermissionHandler,
);
permissionsRouter.delete(
  "/:id",
  validateParams(permissionIdParamSchema),
  deletePermissionHandler,
);
