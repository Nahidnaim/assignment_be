import mongoose from "mongoose"

const productSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    inStock: {
      type: Boolean,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    _id: true, // Enable _id for standalone documents
  }
)

// Create indexes for better query performance
productSchema.index({ id: 1 })
productSchema.index({ category: 1 })
productSchema.index({ brand: 1 })

// Export both schema and model
export { productSchema }
export default mongoose.model("Product", productSchema)
