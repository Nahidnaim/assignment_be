import cron from "node-cron"
import logger from "../utils/logger.js"
import { pingHttpbin } from "./pingService.js"

export const startScheduler = () => {
  cron.schedule(process.env.PING_INTERVAL, async () => {
    try {
      await pingHttpbin()
    } catch (error) {
      logger.error("Scheduled ping failed:", error.message)
    }
  })

  logger.info(
    `Scheduler started: Pinging every ${process.env.PING_INTERVAL} minutes`
  )
}
