import { formatDatabaseConnectionError } from "./connection.js";
import { sql } from "./index.js";

export async function verifyDatabaseConnection(): Promise<void> {
  try {
    await sql`SELECT 1`;
    console.log("Database connected");
  } catch (error) {
    console.error(formatDatabaseConnectionError(error));
    throw error;
  }
}
