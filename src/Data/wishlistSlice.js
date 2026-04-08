import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { wishlistItems: [] },
  reducers: {
    addToWishlist: (state, action) => {
        //Check if an item with same id already exists in the wishlist to avoid duplicates
      const exists = state.wishlistItems.some(item => item.id === action.payload.id)
      // If it doesn't exist, add the new item to the wishlist
      if (!exists) state.wishlistItems.push(action.payload)
    },
    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter((_, i) => i !== action.payload)
    }
  }
})

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer