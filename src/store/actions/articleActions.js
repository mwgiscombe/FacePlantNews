export const ADD_TO_FAVORITES = 'ADD_TO_FAVORITES'
export const HIDE = 'HIDE'
export const READ_LATER = 'READ_LATER'

export const addToFavorites = (article) =>({
    type: ADD_TO_FAVORITES,
    payload: article
})

export const Hide = (article)=>({
    type: HIDE,
    payload: article
})

export const ReadLater = (article)=>({
    type: READ_LATER,
    payload: article
})