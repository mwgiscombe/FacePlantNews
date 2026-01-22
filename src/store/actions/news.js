// Action type constants
export const FETCH_NEWS_LOADING = 'FETCH_NEWS_LOADING'
export const FETCH_NEWS_SUCCESS = 'FETCH_NEWS_SUCCESS'
export const FETCH_NEWS_FAILED = 'FETCH_NEWS_FAILED'

// Action creators: Functions which return action objects
export const fetchNewsLoading = (value) => ({
  type: FETCH_NEWS_LOADING
})

export const fetchNewsSuccess = (articles) => ({
  type: FETCH_NEWS_SUCCESS,
  payload: articles
})

export const fetchNewsFailed = (errorMessage) => ({
  type: FETCH_NEWS_FAILED,
  payload: errorMessage
})

export const fetchNews = (category = 'general') => {
  return async (dispatch) => {
    try {
      dispatch(fetchNewsLoading())

      const API_KEY = '968fefc2-4d92-470a-9c16-48c16d7b0972'
      const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.crimeonline.com%2Fcategory%2Fweird-crime%2Ffeed%2F&api_key=xdhn2kohz8yvtddwwgbq6ohqtavmewwbk3ou671y`
      

      const res = await fetch(API_URL)
      const data = await res.json()
      const articlesWithImages = 
    

      // // const combined =[...data.items, ...data1.items]
      dispatch(fetchNewsSuccess(data.items))
    } catch(error) {
      dispatch(fetchNewsFailed(error.message))
    }
  }
}