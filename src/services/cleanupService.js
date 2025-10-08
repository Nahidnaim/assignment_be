import cron from "node-cron"
import Response from "../models/Response.js"
import logger from "../utils/logger.js"

export const startCleanupScheduler = () => {
  // Run cleanup daily at 2:00 AM
  cron.schedule("0 2 * * *", async () => {
    await cleanupOldRecords()
  })

  logger.info("Cleanup scheduler started: Running daily at 2:00 AM")
}

export const cleanupOldRecords = async () => {
  try {
    const retentionDays = parseInt(process.env.DATA_RETENTION_DAYS) || 30
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - retentionDays)

    logger.info(
      `Starting cleanup of records older than ${retentionDays} days (before ${cutoffDate.toISOString()})`
    )

    const result = await Response.deleteMany({
      timestamp: { $lt: cutoffDate },
    })

    if (result.deletedCount > 0) {
      logger.info(
        `Cleanup completed: Deleted ${result.deletedCount} old records`
      )
    } else {
      logger.info("Cleanup completed: No old records to delete")
    }

    return result
  } catch (error) {
    logger.error("Error during cleanup:", error)
    throw error
  }
}
