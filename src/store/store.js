// src/app/store.js (recommended naming convention)
import { configureStore } from '@reduxjs/toolkit';
import newsReducer from './reducers/newsSlice'

const store = configureStore({
  reducer: {
    // Define a top-level state field for each slice
    news: newsReducer,
    // Add other reducers here as needed:
    // users: usersReducer,
    // posts: postsReducer
  },
});

export default store
