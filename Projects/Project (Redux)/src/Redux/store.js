import { configureStore } from "@reduxjs/toolkit";
import searchReducer from './features/searchSlice';
import collectionReducer from './features/collectionSlice';
import { SiTrendmicro } from "react-icons/si";
export const store = configureStore({
    reducer:{
        search : searchReducer,
        collection : collectionReducer
    }
})

store.subscribe(()=>{
        localStorage.setItem("saved" , JSON.stringify(store.getState().collection.saved))
});