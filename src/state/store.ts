import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter/counterSlice"
import { productSlice } from "./product/productSlice";
import { cartSlice } from "./cart/cartSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        products: productSlice.reducer,
        cart: cartSlice.reducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch