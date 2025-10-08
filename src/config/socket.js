import { Server } from "socket.io"
import logger from "../utils/logger.js"

let io

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" },
  })

  io.on("connection", (socket) => {
    logger.info(`Client connected: ${socket.id}`)

    socket.on("disconnect", () => {
      logger.info(`Client disconnected: ${socket.id}`)
    })
  })

  logger.info("Socket.io initialized")
  return io
}

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized. Call initSocket first.")
  }
  return io
}

export const broadcastData = (event, data) => {
  if (!io) {
    logger.error("Cannot broadcast: Socket.io not initialized")
    return
  }

  const clientCount = io.engine.clientsCount
  io.emit(event, data)
  logger.info(`Event '${event}' broadcasted to ${clientCount} clients`)
}
