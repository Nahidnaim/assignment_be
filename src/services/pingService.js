import axios from "axios"
import { broadcastData } from "../config/socket.js"
import Product from "../models/Product.js"
import Response from "../models/Response.js"
import User from "../models/User.js"
import logger from "../utils/logger.js"
import { generatePayload } from "../utils/payloadGenerator.js"

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Helper function to save user and product data
const saveUserAndProduct = async (payload) => {
  try {
    // Save or update user data
    const savedUser = await User.findOneAndUpdate(
      { id: payload.user.id },
      payload.user,
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    )
    logger.info("User data saved/updated", {
      userId: savedUser.id,
      mongoId: savedUser._id,
    })

    // Save or update product data
    const savedProduct = await Product.findOneAndUpdate(
      { id: payload.product.id },
      payload.product,
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    )
    logger.info("Product data saved/updated", {
      productId: savedProduct.id,
      mongoId: savedProduct._id,
    })

    return { savedUser, savedProduct }
  } catch (error) {
    logger.error("Error saving user or product data:", {
      message: error.message,
      userId: payload.user?.id,
      productId: payload.product?.id,
    })
    throw error
  }
}

const makeRequestWithRetry = async (url, payload, maxRetries = 3) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      logger.info(`Attempt ${attempt}/${maxRetries}: Sending request to ${url}`)
      const response = await axios.post(url, payload, {
        timeout: 30000, // 30 seconds timeout
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "BizScout-Ping-Service/1.0",
        },
      })
      logger.info("Received response from httpbin", {
        status: response.status,
        attempt: attempt,
      })
      return response
    } catch (error) {
      if (attempt === maxRetries) {
        throw error // Throw on final attempt
      }

      const delay = Math.pow(2, attempt) * 1000 // Exponential backoff: 2s, 4s, 8s
      logger.warn(`Attempt ${attempt} failed, retrying in ${delay}ms...`, {
        error: error.message,
      })
      await sleep(delay)
    }
  }
}

export const pingHttpbin = async () => {
  try {
    logger.info("Starting httpbin ping...")

    // Generate payload with error handling
    const payload = generatePayload()
    logger.debug("Generated payload", {
      userId: payload.user.id,
      productId: payload.product.id,
    })

    // Make HTTP request with retry logic
    const response = await makeRequestWithRetry(
      process.env.HTTPBIN_URL,
      payload
    )

    // Save user and product data separately after successful response
    logger.info("Saving user and product data separately...")
    const { savedUser, savedProduct } = await saveUserAndProduct(payload)

    // Store response in database with error handling
    logger.info("Saving response to database...")
    const savedData = await Response.create({
      payload,
      response: response.data,
    })
    logger.info("Response saved to database", { id: savedData._id })

    // Broadcast to connected clients
    broadcastData("newData", {
      ...savedData.toObject(),
      userRef: savedUser._id,
      productRef: savedProduct._id,
    })

    return {
      response: savedData,
      user: savedUser,
      product: savedProduct,
    }
  } catch (error) {
    if (error.name === "ValidationError") {
      logger.error("Database validation error:", {
        message: error.message,
        errors: error.errors,
      })
    } else if (error.code === "ECONNABORTED") {
      logger.error("Request timeout:", { url: process.env.HTTPBIN_URL })
    } else if (error.response) {
      const status = error.response.status
      if (status === 503) {
        logger.warn(
          "Service temporarily unavailable (503). Will retry on next interval.",
          {
            url: process.env.HTTPBIN_URL,
            status: status,
          }
        )
        // Don't throw error for 503, just log and continue
        return null
      } else {
        logger.error("HTTP error response:", {
          status: status,
          data: error.response.data,
        })
      }
    } else if (error.request) {
      logger.error("No response received from httpbin:", {
        url: process.env.HTTPBIN_URL,
      })
    } else {
      logger.error("Unexpected error during ping:", error)
    }

    // To maintain error visibility
    if (!error.response || error.response.status !== 503) {
      throw error
    }
  }
}
