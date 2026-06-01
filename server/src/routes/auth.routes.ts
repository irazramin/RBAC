import { Router } from "express";
import { googleCallback, login, loginWithGoogle, logout, me } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/require-auth.js";
import { validateBody } from "../middleware/validate.js";
import { loginSchema } from "../schemas/auth.schema.js";

export const authRouter = Router();

authRouter.post("/login", validateBody(loginSchema), login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, me);

authRouter.get("/google", loginWithGoogle);
authRouter.get("/google/callback", googleCallback);