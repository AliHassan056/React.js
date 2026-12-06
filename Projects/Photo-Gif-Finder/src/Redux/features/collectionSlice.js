import { createSlice } from "@reduxjs/toolkit";

const collectionSlice = createSlice({
    name : 'collectionSlice',
    initialState : { 
        count : Number( localStorage.getItem('count')) || 0 , 
        saved : JSON.parse(localStorage.getItem('saved')) || {}
    },
    reducers :{
        setCount : (state , action)=>{
            state.count+=action.payload || 1;
            localStorage.setItem('count', state.count)
        },
        addtoSaved : (state , action)=>{
             ({... action.payload , isLiked : true})
            state.saved[action.payload.title] = {... action.payload , isLiked : true};
             localStorage.setItem('saved', JSON.stringify(state.saved));


            
        },

        removefromSaved : (state , action)=>{
             (action)
             delete state.saved[action.payload.title];
             localStorage.setItem('saved', JSON.stringify(state.saved));


            
        }
    }
})

export const {setCount , addtoSaved , removefromSaved} = collectionSlice.actions;
export default collectionSlice.reducer;