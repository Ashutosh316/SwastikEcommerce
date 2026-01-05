import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({
    name:"auth",
    initialState:{
      
        user:null,
        allUser:[],
        loading:false
        
    },

    reducers:{
        //actions
       
        setUser:(state , action) =>{
            state.user = action.payload;
            
        },

        setAllUser:(state , action)=>{
            state.allUser = action.payload;
        },

        setupdateUserRole: (state, action) => {
            // action.payload should be the updated user object
            const updatedUser = action.payload; // Expecting the entire updated user object

            // Find the index of the user in allUser array
            const index = state.allUser.findIndex(user => user._id === updatedUser._id);

            // If the user is found, update their role
            if (index !== -1) {
                state.allUser[index].role = updatedUser.role; // Update the user's role
            }

            // Optionally, update the current user if they are the same
            if (state.user && state.user._id === updatedUser._id) {
                state.user.role = updatedUser.role; // Also update the current user's role
            }
        },

        setLoading:(state , action)=>{
            state.loading = action.payload;
        },
    }
});


export const {setUser, setAllUser , setupdateUserRole , setLoading}=authSlice.actions;
export default authSlice.reducer;