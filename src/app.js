import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { apiVersion } from "./config/version.js";
import { logger } from "./utils/logger.js";
import healthRouter from "./routes/health.routes.js";
import { swaggerSpec } from "./config/swagger.js";

const app = express();

/* Middleware */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "*",
    optionsSuccessStatus: 200,
  })
);

/* Swagger */
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    explorer: true,
  })
);

/* Routes */
app.use(`/api/${apiVersion}`, healthRouter);

/* Error Handling */
app.use((err, req, res, next) => {
  logger.error(err.stack || err.message);

  res.status(err.status || 500).json({
    error: true,
    message: err.message || "Internal Server Error",
  });
});

export default app;
