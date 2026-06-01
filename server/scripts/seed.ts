import "dotenv/config";

import { formatDatabaseConnectionError } from "../src/db/connection.js";
import { sql } from "../src/db/index.js";
import { seedRbac } from "../src/db/seed-rbac.js";
import { seedDemoUser } from "../src/services/user.service.js";

async function main() {
  await seedDemoUser();
  await seedRbac();
  console.log("Demo user and RBAC data seeded (if not already present).");
}

main()
  .catch((error) => {
    console.error(formatDatabaseConnectionError(error));
    process.exit(1);
  })
  .finally(async () => {
    await sql.end();
  });
