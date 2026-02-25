import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCartAPI, updateCartAPI } from "./cartAPI";
import {
  loadCartFromStorage,
  saveCartToStorage,
  calculateTotals,
} from "./cartUtils";

const initialItems = loadCartFromStorage();

const initialState = {
  items: initialItems,
  status: "idle",
  error: null,
  ...calculateTotals(initialItems),
};



export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const data = await fetchCartAPI();
  return data.products || [];
});

export const syncCart = createAsyncThunk(
  "cart/syncCart",
  async (cartItems) => {
    const response = await updateCartAPI(cartItems);
    return response;
  }
);


const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      Object.assign(state, calculateTotals(state.items));
      saveCartToStorage(state.items);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
      Object.assign(state, calculateTotals(state.items));
      saveCartToStorage(state.items);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantity = quantity;

      Object.assign(state, calculateTotals(state.items));
      saveCartToStorage(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      Object.assign(state, calculateTotals([]));
      saveCartToStorage([]);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.map((item) => ({
          id: item.productId,
          quantity: item.quantity,
          price: 100, 
        }));

        Object.assign(state, calculateTotals(state.items));
        saveCartToStorage(state.items);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      .addCase(syncCart.fulfilled, (state) => {
        state.status = "synced";
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;