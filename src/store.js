import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import cartReducer from "../features/cart/cartSlice" ;
import wishlistReducer from "../features/wishlist/wishlistSlice"


export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart:cartReducer,
    wishlist:wishlistReducer,
    
  },
  

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // optional: prevents errors with non‑serializable values
    }),
});
