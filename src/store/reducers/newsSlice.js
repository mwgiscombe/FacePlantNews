import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = '2b7700b316cc4488ba24dd9384663a2b'
const API_URL=
`https://newsapi.org/v2/everything?q="dumb criminal" OR "weird crime" OR "florida man"-"murder" -"kill" -"death"&from=2025-12-21&sortBy=publishedAt&apiKey=${API}`

export const fetchNews = createAsyncThunk(
    'news/fetchNews',
    async () =>{
        const res = await fetch(API_URL)
        const data = await res.json()
        return data.articles
    }
)

const newsSlice = createSlice({
    name: 'news', 
    initialState:{
        articles:[],
        loading: false,
        error: null,
    },
    extraReducers: (builder) =>{
        builder
        .addCase(fetchNews.pending, (state) =>{
            state.loading = true
            state.error = null
        })
        .addCase(fetchNews.fulfilled, (state, action)=>{
            state.loading = false
            state.articles = action.payload
        })
        .addCase(fetchNews.rejected, (state, action) =>{
            state.loading= false
            state.error = action.error.message
        })
    }
})

export default newsSlice.reducer