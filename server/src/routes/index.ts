import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { healthRouter } from "./health.routes.js";
import { permissionsRouter } from "./permissions.routes.js";
import { rolesRouter } from "./roles.routes.js";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/permissions", permissionsRouter);
apiRouter.use("/roles", rolesRouter);
