import type { RequestHandler } from "express";
import passport from "passport";
import crypto from "crypto";

import { env } from "../config/env.js";
import { getPermissionsForUser } from "../services/permissions.service.js";
import type { SafeUser } from "../types/user.js";
import { signAccessToken } from "../utils/jwt.js";

const stateCookieName = "google_oauth_state";
const accessTokenCookieName = "access_token";

const accessTokenCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
};

export const login: RequestHandler = (req, res, next) => {
  passport.authenticate(
    "local",
    { session: false },
    async (
      err: Error | null,
      user: SafeUser | false,
      info: { message?: string } | undefined,
    ) => {
      if (err) {
        next(err);
        return;
      }

      if (!user) {
        res.status(401).json({
          success: false,
          message: info?.message ?? "Invalid credentials",
        });
        return;
      }

      const token = signAccessToken(user);
      const permissionList = await getPermissionsForUser(user.id);

      res.json({
        success: true,
        data: {
          user,
          token,
          permissionList,
        },
      });
    },
  )(req, res, next);
};

export const loginWithGoogle: RequestHandler = (req, res, next) => {
  const state = crypto.randomBytes(32).toString("hex");

  res.cookie(stateCookieName, state, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 5 * 60 * 1000,
  });

  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
    state,
  })(req, res, next);
};

export const googleCallback: RequestHandler = (req, res, next) => {
  const cookieState = req.cookies[stateCookieName];
  const queryState = req.query.state;

  res.clearCookie(stateCookieName, { path: "/" });

  if (!cookieState || queryState !== cookieState) {
    res.status(400).json({ success: false, message: "Invalid OAuth state" });
    return;
  }

  passport.authenticate("google", { session: false }, (err, user: SafeUser | false) => {
    if (err) {
      next(err);
      return;
    }

    if (!user) {
      res.redirect(`${env.CORS_ORIGIN}/login?error=google`);
      return;
    }

    const token = signAccessToken(user);

    res.cookie(accessTokenCookieName, token, {
      ...accessTokenCookieOptions,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    res.redirect(`${env.CORS_ORIGIN}/auth/callback`);
  })(req, res, next);
};

export const logout: RequestHandler = (_req, res) => {
  res.clearCookie(accessTokenCookieName, accessTokenCookieOptions);
  res.json({
    success: true,
    message: "Logged out successfully.",
  });
};

export const me: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }

    const permissionList = await getPermissionsForUser(req.user.id);

    res.json({
      success: true,
      data: {
        user: req.user,
        permissionList,
      },
    });
  } catch (error) {
    next(error);
  }
};
