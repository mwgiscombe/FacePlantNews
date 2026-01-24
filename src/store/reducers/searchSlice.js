import {
    SEARCH_TERM,
    FACE_PALMS_RATING,
    CLEAR_FILTERS,
    searchTerm,
    facePalmsRating
} from '../actions/search'

const initialState={
    searchTerm: '',
    facePalmsRating: 0
}

function search(state= initialState, action){
    switch(action.type){
        case SEARCH_TERM:
            return{
                ...state,
                searchTerm: action.payload
            }
        case FACE_PALMS_RATING:
            return{
                ...state,
                facePalmsRating: action.payload
            }
        case CLEAR_FILTERS:
            return{
                ...state,
                searchTerm: '',
                facePalmsRating: 0
            }
            default:
                return state
    }
}

export default search