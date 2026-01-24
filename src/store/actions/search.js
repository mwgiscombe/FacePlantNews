export const SEARCH_TERM = 'SEARCH_TERM'
export const FACE_PALMS_RATING = 'FACE_PALMS_RATING'
export const CLEAR_FILTERS = 'CLEAR_FILTERS'

export const searchTerm = (value) =>({
    type: SEARCH_TERM,
    payload: value
})

export const facePalmsRating = (value) =>({
    type: FACE_PALMS_RATING,
    payload: value
})

export const clearFilters=()=>({
    type: CLEAR_FILTERS
})