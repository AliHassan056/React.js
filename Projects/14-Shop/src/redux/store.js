import { configureStore } from "@reduxjs/toolkit";
import homeReducer from './features/home';
import cartReducer from './features/cart';
export const store = configureStore({
    reducer : {
        home :homeReducer,
        cart : cartReducer,
    }
})

