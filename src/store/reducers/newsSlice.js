
import img1 from '../../assets/burningpaper.jpg'
import img2 from '../../assets/dogbeach.jpg'
import dog from '../../assets/dogpaper.jpg'
import img4 from '../../assets/dumbHeadlines.webp'
import img5 from '../../assets/llama.jpg'
import img6 from '../../assets/dogbeach.jpg'
import img7 from '../../assets/stupid.jpg'
import img8 from '../../assets/wtf.avif'
import walmart from '../../assets/walmart.webp'
import jail from '../../assets/jail.jpg'
import florida from '../../assets/florida.jpeg'

const backupImages = [img1, img2, dog, img4, img5, img6, img7, img8] 
const keywordImages = { dog: dog, walmart: walmart, jail: jail, florida: florida } 
function getImageForArticle(title) { 
  const lower = title.toLowerCase() 
  for (const keyword in keywordImages) { 
    if (lower.includes(keyword)) { return keywordImages[keyword] } } 
    return backupImages[Math.floor(Math.random() * backupImages.length)] 
  }

import { 
  FETCH_NEWS_LOADING, 
  FETCH_NEWS_SUCCESS,
  FETCH_NEWS_FAILED
} from '../actions/news'

const initialState = {
  loading: false,
  articles: [],
  error: null
}


function newsReducer(state = initialState, action) {

  switch(action.type) {
    case FETCH_NEWS_LOADING:
      return {
        ...state,
        loading: true
      }
    case FETCH_NEWS_SUCCESS:
      return {
        
        ...state,
        loading: false,
        articles: action.payload.map(article => ({
            ...article,
            rating: Math.floor(Math.random()*4+1),
            image: getImageForArticle(article.title)
        }))
      }
    case FETCH_NEWS_FAILED: 
      return {
        ...state,
        loading: false,
        error: action.payload
      }
    default:
      return state
  }
}

export default newsReducer