import postgres, { type Options } from "postgres";

const PLACEHOLDER_PATTERNS = [
  "[YOUR-PASSWORD]",
  "YOUR_PASSWORD",
  "[password]",
  "[PASSWORD]",
  "[your-password]",
];

export function assertDatabaseUrlConfigured(databaseUrl: string): void {
  for (const placeholder of PLACEHOLDER_PATTERNS) {
    if (databaseUrl.includes(placeholder)) {
      throw new Error(
        `DATABASE_URL still contains "${placeholder}". Set your real Supabase database password in server/.env (Project Settings → Database).`,
      );
    }
  }

  if (!databaseUrl.startsWith("postgresql://") && !databaseUrl.startsWith("postgres://")) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection string.");
  }
}

export function isPoolerUrl(databaseUrl: string): boolean {
  const parsed = new URL(databaseUrl);
  return parsed.port === "6543" || parsed.hostname.includes(".pooler.supabase.com");
}

export function getPostgresOptions(databaseUrl: string): Options<Record<string, never>> {
  const parsed = new URL(databaseUrl);
  const useSsl =
    parsed.hostname !== "localhost" && parsed.hostname !== "127.0.0.1";

  return {
    // Supabase transaction pooler (port 6543) does not support prepared statements
    prepare: !isPoolerUrl(databaseUrl),
    ssl: useSsl ? "require" : undefined,
  };
}

export function createPostgresClient(databaseUrl: string, max = 10) {
  assertDatabaseUrlConfigured(databaseUrl);
  return postgres(databaseUrl, {
    ...getPostgresOptions(databaseUrl),
    max,
  });
}

export function formatDatabaseConnectionError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const cause =
    error instanceof Error && "cause" in error && error.cause instanceof Error
      ? error.cause.message
      : "";

  const combined = `${message} ${cause}`.toLowerCase();

  if (combined.includes("tenant") && combined.includes("not found")) {
    return [
      "Database connection failed: Supabase rejected the credentials (tenant/user not found).",
      "",
      "This is almost always a wrong DATABASE_URL, not a schema bug. Fix:",
      "  1. Open Supabase → Project Settings → Database → Connect",
      "  2. Copy the URI and replace [YOUR-PASSWORD] with your real database password",
      "  3. If the password has special characters (@, #, /, etc.), URL-encode it",
      "",
      "Use two URLs (recommended):",
      "  DATABASE_URL        → Transaction pooler, port 6543, user postgres.[project-ref]",
      "  DATABASE_DIRECT_URL → Direct connection, port 5432, user postgres",
      "",
      "Example pooler:",
      "  postgresql://postgres.[ref]:PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres",
      "Example direct (for migrations):",
      "  postgresql://postgres:PASSWORD@db.[ref].supabase.co:5432/postgres",
    ].join("\n");
  }

  return message;
}
