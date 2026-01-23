import { getStatus } from "../services/health.service.js";

export const checkHealth = (req, res) => {
  const result = getStatus();
  res.status(200).json(result);
};