import "dotenv/config"
import http from "http"
import mongoose from "mongoose"
import app from "./src/app.js"
import { connectDatabase } from "./src/config/database.js"
import { validateEnv } from "./src/config/envValidator.js"
import { initSocket } from "./src/config/socket.js"
import { startCleanupScheduler } from "./src/services/cleanupService.js"
import { startScheduler } from "./src/services/scheduler.js"
import logger from "./src/utils/logger.js"

// Validate environment variables
validateEnv()

const PORT = process.env.PORT || 3000
const server = http.createServer(app)

initSocket(server)
await connectDatabase()
startScheduler()
startCleanupScheduler()

server.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`)
  logger.info(`Health check available at http://localhost:${PORT}/health`)
  logger.info(
    `Data retention policy: ${process.env.DATA_RETENTION_DAYS || 30} days`
  )
})

// Graceful shutdown
const gracefulShutdown = async (signal) => {
  logger.info(`${signal} received. Starting graceful shutdown...`)

  server.close(async () => {
    logger.info("HTTP server closed")

    try {
      await mongoose.connection.close()
      logger.info("MongoDB connection closed")
      logger.info("Graceful shutdown completed")
      process.exit(0)
    } catch (error) {
      logger.error("Error during shutdown:", error)
      process.exit(1)
    }
  })

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error("Forced shutdown after timeout")
    process.exit(1)
  }, 10000)
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"))
process.on("SIGINT", () => gracefulShutdown("SIGINT"))

process.on("unhandledRejection", (err) => {
  logger.error("Unhandled Rejection:", err)
  gracefulShutdown("unhandledRejection")
})

process.on("uncaughtException", (err) => {
  logger.error("Uncaught Exception:", err)
  gracefulShutdown("uncaughtException")
})
