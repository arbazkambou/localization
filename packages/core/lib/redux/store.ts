import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@workspace/core/lib/redux/slices/cartSlice";
import { promoCodeReducer } from "./slices/promoCodeSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    promoCode: promoCodeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDisPatch = typeof store.dispatch;
