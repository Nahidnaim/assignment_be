import logger from "../utils/logger.js"

const requiredEnvVars = [
  "PORT",
  "MONGODB_URI",
  "PING_INTERVAL",
  "HTTPBIN_URL",
  "LOG_LEVEL",
  "NODE_ENV",
  "ALLOWED_ORIGINS",
  "DATA_RETENTION_DAYS",
]

export const validateEnv = () => {
  logger.info("Validating environment variables...")

  const missing = requiredEnvVars.filter((key) => !process.env[key])

  if (missing.length > 0) {
    logger.error(
      `Missing required environment variables: ${missing.join(", ")}`
    )
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    )
  }

  logger.info("All required environment variables are present")
  return true
}
