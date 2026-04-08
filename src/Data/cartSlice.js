
import { createSlice } from "@reduxjs/toolkit";


 const cartSlice = createSlice ({
   
    name:"cart",
   
    initialState : {cartItems : [] },

 
     reducers:{
       
        addToCart : (state, action) => {
             
            state.cartItems.push(action.payload);//push the new item to the cartItems array
        },
        //(_)unused parameter
        removeFromCart : (state, action) => {
          state.cartItems = state.cartItems.filter((_, i) => i !== action.payload);  //Keep items whose index is NOT equal to payload
     },
        updateQuantity : (state, action) => {
            const {index, quantity} = action.payload;
            //checks if item exist at the given index and if it does then update its quantity
            if(state.cartItems[index]){
                state.cartItems[index].quantity = quantity;
            }
        },
        // Clear the cart by setting cartItems to an empty array
        clearCart: (state) => {
        state.cartItems = []
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
