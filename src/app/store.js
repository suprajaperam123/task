
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice"; 

export const store = configureStore({
  reducer: {
    auth: authReducer
    
  },
  

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // optional: prevents errors with non‑serializable values
    }),
});
