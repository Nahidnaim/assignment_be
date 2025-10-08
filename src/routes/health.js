import express from "express"
import mongoose from "mongoose"
import { getIO } from "../config/socket.js"

const router = express.Router()

router.get("/", async (req, res) => {
  const dbStatus =
    mongoose.connection.readyState === 1 ? "connected" : "disconnected"

  let socketStatus = "disconnected"
  let connectedClients = 0

  try {
    const io = getIO()
    socketStatus = "connected"
    connectedClients = io.engine.clientsCount
  } catch (error) {
    socketStatus = "not initialized"
  }

  const health = {
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    services: {
      database: {
        status: dbStatus,
        name: mongoose.connection.name,
      },
      socketio: {
        status: socketStatus,
        connectedClients,
      },
    },
    memory: {
      rss: `${Math.round(process.memoryUsage().rss / 1024 / 1024)}MB`,
      heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
    },
  }

  const statusCode = dbStatus === "connected" ? 200 : 503
  res.status(statusCode).json(health)
})

export default router
