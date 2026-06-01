import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { verifyDatabaseConnection } from "./db/verify-connection.js";

const app = createApp();

async function start() {
  await verifyDatabaseConnection();

  const server = app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT} [${env.NODE_ENV}]`);
  });

  return server;
}

const serverPromise = start().catch((error) => {
  console.error(error);
  process.exit(1);
});

function shutdown(signal: string) {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  void serverPromise.then((server) => {
    server.close(() => {
      console.log("HTTP server closed.");
      process.exit(0);
    });
  });

  setTimeout(() => {
    console.error("Forced shutdown after timeout.");
    process.exit(1);
  }, 10_000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
