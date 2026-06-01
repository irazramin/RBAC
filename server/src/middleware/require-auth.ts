import type { RequestHandler } from "express";
import passport from "passport";
import type { SafeUser } from "../types/user.js";

export const requireAuth: RequestHandler = (req, res, next) => {
  passport.authenticate(
    "jwt",
    { session: false },
    (err: Error | null, user: SafeUser | false) => {
      if (err) {
        next(err);
        return;
      }

      if (!user) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      req.user = user;
      next();
    },
  )(req, res, next);
};
