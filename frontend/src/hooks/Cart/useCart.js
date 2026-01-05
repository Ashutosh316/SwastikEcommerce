import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCartProduct, setCartCount, setCartItems, setError, updateCartItem } from '../../redux/cartSlice';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const useCart = () => {
 
    const dispatch = useDispatch();
    const {cartItems} = useSelector(store=>store.cart)
    const {user} = useSelector(store=>store.auth);

    // Add product to the cart
    const addtoCart = async (productId, quantity) => {
      //check if user is login or not
      if(!user){
        toast.error("You need to be logged in to add items to the cart.");
        return;
      }
        // Check if the item is already in the cart
        const existingItem = cartItems.find(item => item.productId === productId);
    
        if (existingItem) {
            // If the item is already in the cart, show the message "Item already exists"
            toast.error("Item already exists in the cart.");
        } else {
            // If the item is not in the cart, add the item
            try {
                const res = await axios.post('http://localhost:5000/api/cart/addtoCart', { productId, quantity }, {
                    withCredentials: true
                });
    
                dispatch(addToCartProduct(res.data.cart)); // Add item to the cart
                toast.success(res.data.message || "Item added successfully!"); // Show success message
                getCartCount(); // update the cart count after adding an item.
            } catch (error) {
                console.error(error);
                toast.error("Failed to add to cart. Please try again.");
            }
        }
    };


    // Count the number of products in the cart
  const getCartCount = async () => {
    try {
    
      const res = await axios.get('http://localhost:5000/api/cart/addtocountproduct',{
        withCredentials:true
      });
      dispatch(setCartCount(res.data.count)); // Dispatch action to set cart count in Redux
      console.log("cartcount", res.data.count)
    } catch (error) {
      dispatch(setError(error.response?.data?.message || 'Error fetching cart count'));
    } 
  };



    // Get the cart items for the user
    const getCartItems = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/cart/view-card-product', {
                withCredentials: true
            });
            dispatch(setCartItems(res.data.cartItems));
            console.log("cartItems", res.data.cartItems);
        } catch (error) {
            console.log(error);
            dispatch(setError(error.response?.data?.message || 'Error fetching cart items'));
        }
    };


    // Update the quantity of a product in the cart
  const updateCartProduct = async (productId, quantity) => {
    try {
     
      const res = await axios.post('http://localhost:5000/api/cart/update-cart-product', { productId, quantity },{
        withCredentials:true
      });
      dispatch(updateCartItem(res.data.cartItem)); // Dispatch action to update item in Redux
      console.log("updatecart",res.data.cartItem);
      
    } catch (error) {
      dispatch(setError(error.response?.data?.message || 'Error updating cart item'));
    }
  };


   // Delete a product from the cart
   const deleteCartProduct = async (productId) => {
    try {
     
      await axios.post('http://localhost:5000/api/cart/delete-cart-product', { productId },{
        withCredentials:true
      });
      dispatch(deleteCartItem({ productId })); // Dispatch action to remove item from Redux
      getCartItems(); // Refetch updated cart items after deleting
      console.log("deletecart",productId);
    } catch (error) {
      dispatch(setError(error.response?.data?.message || 'Error deleting cart item'));
    } 
  };
    
return{
    addtoCart,
    getCartCount,
    getCartItems,
    updateCartProduct,
    deleteCartProduct,
}
}

export default useCart