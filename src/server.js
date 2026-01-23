import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import { logger } from "./utils/logger.js";

dotenv.config();

const PORT = Number(process.env.API_PORT) || 8000;

/* Create Server */
const server = http.createServer(app);

/* Start Server */
server.listen(PORT, () => {
  logger.info(`🚀 API running on port ${PORT}`);
});

/* Error Handling */
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    logger.error(`Port ${PORT} is already in use`);
  } else {
    logger.error("Server startup error", error);
  }

  process.exit(1);
});

/* Graceful Shutdown */
const shutdown = (signal) => {
  logger.info(`${signal} received. Shutting down gracefully...`);

  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });

  // Force shutdown if hanging
  setTimeout(() => {
    logger.error("Forced shutdown");
    process.exit(1);
  }, 10000);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
