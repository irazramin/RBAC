# Permission API

## Database (Supabase + Drizzle)

1. Copy `.env.example` to `.env`.

2. In Supabase → **Project Settings → Database → Connect**, copy **both** connection strings and replace `YOUR_PASSWORD` with your real database password (URL-encode `@`, `#`, `/`, etc. if present).

   | Variable | Use | Format |
   |----------|-----|--------|
   | `DATABASE_URL` | API runtime | Pooler, port **6543**, user `postgres.[project-ref]` |
   | `DATABASE_DIRECT_URL` | `db:migrate`, `db:seed`, `db:check` | Direct, port **5432**, user `postgres` |

   If you see `tenant/user postgres.[ref] not found`, the password or URL is wrong — not a Drizzle schema issue.

3. Apply migrations:

   ```bash
   npm run db:migrate
   ```

   For quick local prototyping without migration files:

   ```bash
   npm run db:push
   ```

3. Seed the demo admin user:

   ```bash
   npm run db:seed
   ```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate SQL migrations from schema changes |
| `npm run db:migrate` | Apply migrations to the database |
| `npm run db:push` | Push schema directly (dev only) |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run db:seed` | Insert demo user if missing |

## Schema

| Table | Purpose |
|-------|---------|
| `users` | Auth accounts (local + Google) |
| `permissions` | Feature/action flags (`mark.view`, etc.) |
| `roles` | Named roles with description |
| `role_permissions` | Many-to-many: role ↔ permission |
| `user_roles` | Many-to-many: user ↔ role |

Drizzle definitions live in `src/db/schema/`.

Apply RBAC tables after pulling:

```bash
npm run db:apply-rbac
npm run db:seed
```

Expected columns (snake_case in Postgres, camelCase in Drizzle):

| Drizzle field | DB column | Type |
|---------------|-----------|------|
| `id` | `id` | `uuid` |
| `email` | `email` | `text` (unique) |
| `emailVerified` | `email_verified` | `boolean` |
| `passwordHash` | `password_hash` | `text` (nullable) |
| `googleId` | `google_id` | `text` (nullable, unique) |
| `name` | `name` | `text` |
| `avatarUrl` | `avatar_url` | `text` |

Verify your live DB matches:

```bash
npm run db:check
```

If you see `column "email_verified" does not exist`, your Supabase `users` table was created with an old schema. Recreate it:

```bash
npm run db:repair   # drops legacy table, creates Drizzle schema (via pooler)
npm run db:seed
```
