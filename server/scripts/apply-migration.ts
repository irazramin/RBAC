import "dotenv/config";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  assertDatabaseUrlConfigured,
  createPostgresClient,
  formatDatabaseConnectionError,
} from "../src/db/connection.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function main() {
  const migrationFile = process.argv[2];

  if (!migrationFile) {
    throw new Error("Usage: tsx scripts/apply-migration.ts <migration-file.sql>");
  }

  const databaseUrl = process.env.DATABASE_URL ?? process.env.DATABASE_DIRECT_URL;

  if (!databaseUrl) {
    throw new Error("Set DATABASE_URL in server/.env");
  }

  assertDatabaseUrlConfigured(databaseUrl);

  const migrationPath = join(__dirname, "../drizzle", migrationFile);
  const migrationSql = readFileSync(migrationPath, "utf8");
  const statements = migrationSql
    .split("--> statement-breakpoint")
    .map((statement) => statement.trim())
    .filter(Boolean);

  const sql = createPostgresClient(databaseUrl, 1);

  try {
    for (const statement of statements) {
      await sql.unsafe(statement);
    }

    console.log(`Applied migration: ${migrationFile}`);
  } finally {
    await sql.end();
  }
}

main().catch((error) => {
  console.error(formatDatabaseConnectionError(error));
  process.exit(1);
});
