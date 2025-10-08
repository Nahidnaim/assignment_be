import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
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
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      street: String,
      city: String,
      country: String,
      zipCode: String,
    },
    age: {
      type: Number,
      required: true,
    },
    username: {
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
userSchema.index({ id: 1 })
userSchema.index({ email: 1 })

// Export both schema and model
export { userSchema }
export default mongoose.model("User", userSchema)
