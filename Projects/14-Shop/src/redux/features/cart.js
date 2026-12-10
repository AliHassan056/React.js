
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cartSlice",

  initialState: {
    itemsCount: Number(localStorage.getItem("count")) || 0,
    items: JSON.parse(localStorage.getItem("cartItems")) || []
  },

  reducers: {
    setItemsCount(state, action) {
      state.itemsCount += action.payload;

      localStorage.setItem("count", state.itemsCount);
    },

    addItem(state, action) {
      state.items.push(action.payload);

      localStorage.setItem(
        "cartItems",
        JSON.stringify(state.items)
      )

      
    },
    removeItem(state, action){
      const items = (state.items).filter((item)=>{
        return item.title !==action.payload.title;
      })
      state.items = items
      localStorage.setItem('cartItems',JSON.stringify(items));
      
    }
  }
});

export const { setItemsCount, addItem,removeItem } = cartSlice.actions;

export default cartSlice.reducer;
