import mongoose from "mongoose"
import { productSchema } from "./Product.js"
import { userSchema } from "./User.js"

const responseSchema = new mongoose.Schema({
  payload: {
    user: {
      type: userSchema,
      required: true,
    },
    product: {
      type: productSchema,
      required: true,
    },
    timestamp: {
      type: String,
      required: true,
    },
  },
  response: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
})

// Create indexes for better query performance
responseSchema.index({ timestamp: -1 })
responseSchema.index({ "payload.user.id": 1 })
responseSchema.index({ "payload.product.id": 1 })

export default mongoose.model("Response", responseSchema)
