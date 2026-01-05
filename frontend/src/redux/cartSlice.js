import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: [],   // For view-card-product
    cartCount: 0,    // For addtocountproduct
    loading: false,  // For all operations to handle API loading
    error: null,     // For handling errors during any API request
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartItems(state, action) {
      state.cartItems = action.payload;
    },
    addToCartProduct(state, action) {
      state.cartItems.push(action.payload); // Assuming payload is the cart item object
    },
    updateCartItem(state, action) {
      const index = state.cartItems.findIndex(item => item.productId === action.payload.productId);
      if (index !== -1) {
        state.cartItems[index] = action.payload; // Update the item in the cart
      }
    },
    deleteCartItem(state, action) {
      state.cartItems = state.cartItems.filter(item => item.productId !== action.payload.productId); // Remove item from cart
    },
    setCartCount(state, action) {
      state.cartCount = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    clearError(state) {
      state.error = null; // Clear the error message
    },
  },
});

// Export actions
export const {
  setCartItems,
  addToCartProduct,
  updateCartItem,
  deleteCartItem,
  setCartCount,
  setLoading,
  setError,
  clearError,
} = cartSlice.actions;

// Export the reducer
export default cartSlice.reducer;
