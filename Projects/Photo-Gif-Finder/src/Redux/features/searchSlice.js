import { createSlice } from "@reduxjs/toolkit";

const serachSlice = createSlice({
        name : 'searchSlice',
        initialState:{
            query: "Random",
            activeTab:"Photos",
            result : [],
            loading:false,
            error : false
        },
        reducers: {
            setQuery : (state , action)=>{
                state.query = action.payload
            },
        setActiveTab : (state , action)=>{
            state.activeTab = action.payload
        },
        
        setResult : (state , action)=>{
            state.result = action.payload
           
            state.loading = false
        },
        setLoading : (state , action)=>{
            state.loading = true
            state.error = null
        },
        setError : (state , action)=>{
            state.loading = false
            state.error = action.payload
        },
        clearResult : (state)=>{
            state.result = []
        }
    }
})

export const {
    setQuery ,
    setActiveTab ,
    setResult , 
    setLoading,
    setError,
    clearResult } = serachSlice.actions
export default serachSlice.reducer; 