import "dotenv/config";

import {
  assertDatabaseUrlConfigured,
  createPostgresClient,
  formatDatabaseConnectionError,
} from "../src/db/connection.js";

async function main() {
  const databaseUrl = process.env.DATABASE_URL ?? process.env.DATABASE_DIRECT_URL;

  if (!databaseUrl) {
    throw new Error("Set DATABASE_URL in server/.env");
  }

  assertDatabaseUrlConfigured(databaseUrl);

  const sql = createPostgresClient(databaseUrl, 1);

  try {
    await sql`SELECT 1`;
    console.log("Connection OK");

    const cols = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'users'
      ORDER BY ordinal_position
    `;
    console.log("users columns:", JSON.stringify(cols, null, 2));

    const rows = await sql`SELECT id, email, google_id FROM users LIMIT 5`;
    console.log("users rows:", JSON.stringify(rows, null, 2));
  } finally {
    await sql.end();
  }
}

main().catch((error) => {
  console.error(formatDatabaseConnectionError(error));
  process.exit(1);
});
