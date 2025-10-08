import logger from "../utils/logger.js"

export const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
      : ["*"]

    // Allow requests with no origin (like mobile apps, Postman, etc.)
    if (!origin) {
      return callback(null, true)
    }

    // In development, allow all origins
    if (
      process.env.NODE_ENV === "development" &&
      allowedOrigins.includes("*")
    ) {
      return callback(null, true)
    }

    // Check if origin is in allowed list
    if (allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      logger.warn(`CORS blocked request from origin: ${origin}`)
      callback(new Error("Not allowed by CORS"))
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  maxAge: 86400, // 24 hours
  optionsSuccessStatus: 200,
}
