import swaggerJSDoc from "swagger-jsdoc";
import { apiVersion } from "./version.js";

const swaggerDefinition = {
  openapi: "3.0.3",
  info: {
    title: "My API",
    version: apiVersion,
    description: "API documentation",
  },
  servers: [
    {
      url: `/api/${apiVersion}`,
      description: "API base URL",
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: [
    "./src/routes/*.js",          // route annotations
    "./src/modules/**/*.js",      // if using module-based structure
  ],
};

export const swaggerSpec = swaggerJSDoc(options);
