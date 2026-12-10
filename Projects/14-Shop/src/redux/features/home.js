    import { createSlice } from "@reduxjs/toolkit";

    const homeSlice = createSlice({
        name : 'homeSlice',
        initialState : {
            result : [],
            isLoading : false
        },
        reducers : {
            setResult(state , action){
                state.result = action.payload;
                state.isLoading = false
            },

            setLoading(state , action){
                state.isLoading = true
            }
        }
    })
    export const { setResult ,setLoading} = homeSlice.actions
    export default homeSlice.reducer