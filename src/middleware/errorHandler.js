import logger from "../utils/logger.js"

export const errorHandler = (err, req, res, next) => {
  logger.error(`${err.message}`, {
    path: req.path,
    method: req.method,
    stack: err.stack,
  })

  const statusCode = err.statusCode || 500
  const message = err.message || "Internal Server Error"

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    },
    timestamp: new Date().toISOString(),
  })
}

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: {
      message: "Route not found",
    },
  })
}
