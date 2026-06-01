import { drizzle } from "drizzle-orm/postgres-js";

import { env } from "../config/env.js";
import { createPostgresClient } from "./connection.js";
import * as schema from "./schema/index.js";

const client = createPostgresClient(env.DATABASE_URL);

export const db = drizzle(client, { schema });
export { client as sql };
