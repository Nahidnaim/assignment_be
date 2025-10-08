import compression from "compression"
import cors from "cors"
import dotenv from "dotenv"
import express from "express"
import helmet from "helmet"
import { corsOptions } from "./config/cors.js"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js"
import { apiLimiter } from "./middleware/rateLimiter.js"
import dataRoutes from "./routes/data.js"

dotenv.config()

const app = express()

app.use(cors())

const setupMiddleware = (app) => {
  // Security middleware
  app.use(helmet())

  // CORS configuration
  app.use(cors(corsOptions))
  // Rate limiting
  app.use("/api", apiLimiter)

  // Body parsing and compression
  app.use(compression())
  app.use(express.json({ limit: "10mb" }))
  app.use(express.urlencoded({ extended: true, limit: "10mb" }))
}

setupMiddleware(app)
app.use("/api/data", dataRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
