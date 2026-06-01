import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z.string().default("*"),
  JWT_SECRET: z.string().min(16).default("dev-jwt-secret-change-me"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  DEMO_USER_EMAIL: z.string().email().default("admin@example.com"),
  DEMO_USER_PASSWORD: z.string().min(6).default("password123"),
  GOOGLE_CLIENT_ID: z.string().min(1).default(""),
  GOOGLE_CLIENT_SECRET: z.string().min(1).default(""),
  AUTH_SECRET: z.string().min(1).default(""),
  DATABASE_URL: z
    .string()
    .min(1)
    .refine(
      (url) =>
        !/\[YOUR-PASSWORD\]|YOUR_PASSWORD|\[password\]|\[PASSWORD\]|\[your-password\]/i.test(
          url,
        ),
      {
        message:
          "DATABASE_URL contains a placeholder password. Set your real Supabase password in server/.env.",
      },
    ),
  /** Direct connection (port 5432) for migrations; pooler URL stays in DATABASE_URL */
  DATABASE_DIRECT_URL: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("Invalid environment variables:", result.error.flatten().fieldErrors);
    process.exit(1);
  }

  return result.data;
}

export const env = loadEnv();
