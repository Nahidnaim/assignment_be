import express from "express"
import Product from "../models/Product.js"
import Response from "../models/Response.js"
import User from "../models/User.js"
import { cleanupOldRecords } from "../services/cleanupService.js"

const router = express.Router()

router.get("/", async (req, res, next) => {
  try {
    const { limit = 50, page = 1 } = req.query
    const skip = (page - 1) * limit

    const data = await Response.find()
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(skip)

    const total = await Response.countDocuments()

    res.json({
      data,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
})

router.get("/:id", async (req, res, next) => {
  try {
    const data = await Response.findById(req.params.id)
    if (!data) {
      const error = new Error("Not found")
      error.statusCode = 404
      throw error
    }
    res.json(data)
  } catch (error) {
    next(error)
  }
})

// User endpoints
router.get("/users", async (req, res, next) => {
  try {
    const { limit = 50, page = 1 } = req.query
    const skip = (page - 1) * limit

    const users = await User.find()
      .sort({ updatedAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)

    const total = await User.countDocuments()

    res.json({
      data: users,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
})

router.get("/users/:id", async (req, res, next) => {
  try {
    const user = await User.findOne({ id: req.params.id })
    if (!user) {
      const error = new Error("User not found")
      error.statusCode = 404
      throw error
    }
    res.json(user)
  } catch (error) {
    next(error)
  }
})

// Product endpoints
router.get("/products", async (req, res, next) => {
  try {
    const { limit = 50, page = 1, category, brand } = req.query
    const skip = (page - 1) * limit

    const filter = {}
    if (category) filter.category = category
    if (brand) filter.brand = brand

    const products = await Product.find(filter)
      .sort({ updatedAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)

    const total = await Product.countDocuments(filter)

    res.json({
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
})

router.get("/products/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id })
    if (!product) {
      const error = new Error("Product not found")
      error.statusCode = 404
      throw error
    }
    res.json(product)
  } catch (error) {
    next(error)
  }
})

// Manual cleanup endpoint (for testing/admin)
router.post("/cleanup", async (req, res, next) => {
  try {
    const result = await cleanupOldRecords()
    res.json({
      success: true,
      message: "Cleanup completed",
      deletedCount: result.deletedCount,
    })
  } catch (error) {
    next(error)
  }
})

export default router
