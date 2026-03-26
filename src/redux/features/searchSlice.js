import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name:'Search',
    initialState:{
        query: '',
        activeTab: 'photos',
        result: [],
        loading: false,
        error:null
    },
    reducers:{
        setQuery(state, action){
            state.query = action.payload
        },
        setActiveTab(state,action){
            state.activeTab = action.payload
        },
        setLoading(state){
            state.loading = true
            state.error = null
        },  
        setResults(state,action){
            state.results = action.payload
            state.loading = false
        },
        setError(state, action){
            state.query = action.payload
            state.loading = false
        },
        clearResults(state){
            state.result = []
        }
    }
})


export const {setQuery, setActiveTab, setError, setLoading, setResults, clearResults} = searchSlice.actions

export default searchSlice.reducer