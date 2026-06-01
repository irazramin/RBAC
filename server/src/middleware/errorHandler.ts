import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../types/errors.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: err.flatten().fieldErrors,
    });
    return;
  }

  const cause =
    err instanceof Error && "cause" in err && err.cause instanceof Error
      ? err.cause.message
      : undefined;

  console.error(err);
  if (cause) {
    console.error("Caused by:", cause);
  }

  const devMessage = cause ? `${err.message} — ${cause}` : err.message;

  res.status(500).json({
    success: false,
    message: env.NODE_ENV === "production" ? "Internal server error" : devMessage,
  });
};
