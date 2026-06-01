import "dotenv/config";
import { defineConfig } from "drizzle-kit";

import { assertDatabaseUrlConfigured } from "./src/db/connection.js";

const migrationUrl = process.env.DATABASE_DIRECT_URL ?? process.env.DATABASE_URL;

if (!migrationUrl) {
  throw new Error(
    "Set DATABASE_URL (and optionally DATABASE_DIRECT_URL for migrations) in server/.env",
  );
}

assertDatabaseUrlConfigured(migrationUrl);

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: migrationUrl,
  },
});
