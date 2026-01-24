import { createStore, combineReducers, applyMiddleware  } from 'redux'
import { thunk } from 'redux-thunk'
import { composeWithDevTools } from '@redux-devtools/extension';
import newsReducer from './reducers/newsSlice';
import articleActions from './reducers/articleActionsSlice';
import search from './reducers/searchSlice';

const rootReducer = combineReducers({
  news: newsReducer,
  articleActions: articleActions,
  search: search
})

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)))
export default store