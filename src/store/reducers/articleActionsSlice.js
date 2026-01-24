import{
    ADD_TO_FAVORITES,
    HIDE,
    READ_LATER, 
    REMOVE_FROM_READ_LATER
} from '../actions/articleActions'

const initialState= {
    favorites: [],
    hidden:[],
    readLater:[]

}

function articleActions(state = initialState, action){
    switch(action.type){
        case ADD_TO_FAVORITES:
            return{
                ...state,
                favorites: [...state.favorites, action.payload]
            };
        case HIDE:
            return{
                ...state,
                hidden: [...state.hidden, action.payload]
            }
            case READ_LATER:
            return{
                ...state,
                readLater: [...state.readLater, action.payload]
            }
            case REMOVE_FROM_READ_LATER:
                return{
                    ...state,
                    readLater: state.readLater.filter(
                        a=> a.title !== action.payload.title
                    )
                }
        default:
            return state
    }
}

export default articleActions