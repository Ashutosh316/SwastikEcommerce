import {createSlice} from "@reduxjs/toolkit"

const productSlice = createSlice({
    name:"product",
    initialState:{
        product:null,
        allProducts:[],
        categoryOne:[],
        categories: {}, // Keyed state for different categories,  // New state variable for category products
        searchQuery:"",
    },

    reducers:{
        //actions
        setProduct: (state, action) => {
            const updatedProduct = action.payload;
            console.log("Reducer: updating product with:", updatedProduct);

            // Update the current product in state
            state.product = updatedProduct;

            // Find the index of the product in allProducts
            const index = state.allProducts.findIndex(product => product._id === updatedProduct._id);
            if (index !== -1) {
                state.allProducts[index] = updatedProduct; // Update the existing product in allProducts
            }
        },

        // updateProduct: (state, action) => {
        //     console.log("Reducer: updating product with:", action.payload);
        //     if (state.product && state.product._id === action.payload._id) {
        //         state.product = { ...state.product, ...action.payload }; // Update the product state
        //     }
        // },
        

        setAllProduct:(state,action)=>{
            state.allProducts = action.payload;
        },

        setCategoryOne:(state,action)=>{
            state.categoryOne = action.payload;
        },
        setCategoryWiseProducts: (state, action) => {
            const { category, products } = action.payload;
            // Har category ke products ko alag key me store karenge
            state.categories[category] = products;

            
        },
        setSearchQuery:(state,action)=>{
            state.searchQuery = action.payload;
        }

        
    }
})

export const {setProduct  , setAllProduct , setCategoryOne , setCategoryWiseProducts , setSearchQuery} = productSlice.actions;
export default productSlice.reducer;