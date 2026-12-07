import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { count: 0 },
  reducers: {
    addItem(state) {
      state.count += 1;
    },
    removeItem(state) {
      state.count = Math.max(0, state.count - 1);
    },
    clearCart(state) {
      state.count = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
