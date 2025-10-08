import mongoose from "mongoose"
import logger from "../utils/logger.js"

export const connectDatabase = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in environment variables")
    }

    await mongoose.connect(process.env.MONGODB_URI)
    logger.info("MongoDB connected successfully")
    logger.info(`Database: ${mongoose.connection.name}`)
  } catch (error) {
    logger.error("MongoDB connection error:", error)
    process.exit(1)
  }
}
