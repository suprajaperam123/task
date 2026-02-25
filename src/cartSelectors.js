// features/cart/cartSelectors.js

import { createSelector } from "@reduxjs/toolkit";

export const selectCart = (state) => state.cart;

export const selectCartItems = createSelector(
  [selectCart],
  (cart) => cart.items
);

export const selectTotalQuantity = createSelector(
  [selectCart],
  (cart) => cart.totalQuantity
);

export const selectTotalAmount = createSelector(
  [selectCart],
  (cart) => cart.totalAmount
);