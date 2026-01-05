import AddToCart from "../../models/cartProduct.js";
import {Product} from "../../models/productModel.js"; // Ensure you import your product model correctly

// Add to Cart Controller
export const addToCartController = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.id; // Extract user ID from auth middleware
    console.log("Product ID:", productId);
    console.log("Quantity:", quantity);
    
    // Validate productId
    if (!productId || productId === null || productId === undefined) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    // Validate product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Log product details for debugging
    console.log('Product found:', product);

    // Validate quantity
    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ success: false, message: "Invalid quantity" });
    }

    // Validate product price
    if (typeof product.price !== 'number' || product.price <= 0) {
      return res.status(400).json({ success: false, message: "Invalid product price" });
    }

    // Calculate total price for the item being added
    const totalPrice = product.price * quantity;

    // Log total price for debugging
    console.log('Total Price:', totalPrice);

    // Check if the cart already exists for the user
    let cart = await AddToCart.findOne({ userId, productId });

    if (!cart) {
      // If the product is not in the cart, create a new entry
      cart = new AddToCart({
        productId,
        userId,
        quantity,
        totalPrice, // Set the total price for this new item
      });
    } else {
      // If the product is already in the cart, update the quantity and recalculate total price
      cart.quantity += quantity;
      cart.totalPrice += totalPrice; // Update total price based on new quantity
    }

    await cart.save();
    return res.status(200).json({ success: true, message: "Product added to cart", cart });

  } catch (error) {
    console.error('Error adding to cart:', error);
    return res.status(500).json({ success: false, message: "Server error", error });
  }
};




// Count the number of products in the user's cart
export const countAddToCartProductController = async (req, res) => {
  const userId = req.id;

  try {
    const count = await AddToCart.countDocuments({ userId });
    res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};





// View Cart Products Controller
export const addToCartViewProduct = async (req, res) => {
  const userId = req.id; // Extract user ID from auth middleware

  try {
    // Find all cart items for the user
    const cartItems = await AddToCart.find({
      userId,
      productId: { $exists: true, $ne: null }
    }).populate("productId");
    // Return the cart items
    return res.status(200).json({
      success: true,
      cartItems,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};




// Update Cart Product Controller
export const updateAddToCartProduct = async (req, res) => {
  const userId = req.id; // Extract user ID from auth middleware
  const { productId, quantity } = req.body; // Get productId and quantity from the request body

  try {
    // Find the cart item for the user
    const cartItem = await AddToCart.findOne({ userId, productId });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    // Update the quantity
    cartItem.quantity = quantity;

    await cartItem.save(); // Save the updated cart item

    return res.status(200).json({
      success: true,
      message: "Cart product updated successfully",
      cartItem,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};



// Delete Cart Product Controller
export const deleteAddToCartProduct = async (req, res) => {
  const userId = req.id; // Extract user ID from auth middleware
  const { productId } = req.body; // Get productId from the request body

  try {
    // Find and delete the cart item for the user
    const result = await AddToCart.findOneAndDelete({ userId, productId });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};
