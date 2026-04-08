import { createSlice } from "@reduxjs/toolkit";

//creating a slice 
const productSlice = createSlice({
    //name of the slice
  name: "products",
  //initial value of the slice
  initialState: { selectedProduct : null },
  //reducers to update the state
  reducers :{
    // state(current state) action(info. sent when dispatching)
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    }
  }
});

export const { setSelectedProduct } = productSlice.actions;//exporting the action creator function to update the selected product in the state
export default productSlice.reducer; //exporting the reducer to be used in the store configuration 