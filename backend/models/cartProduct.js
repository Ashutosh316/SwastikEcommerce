import mongoose from "mongoose";

// Define the Add to Cart schema
const addToCartSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the Product model
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1, // Default quantity set to 1
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the User model
      ref: "User",
      required: true,
    },
    totalPrice: { // Include totalPrice field in your schema
      type: Number,
      required: true,
      default: 0, // Default value
    },
  },
  {
    timestamps: true, // Automatically manages `createdAt` and `updatedAt`
  }
);

// Create and export the model
const AddToCart = mongoose.model("AddToCart", addToCartSchema);

export default AddToCart;
