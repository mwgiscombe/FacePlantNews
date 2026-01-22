import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../store/reducers/newsSlice";

function NewsFeed(){
    const dispatch = useDispatch()
    const {articles, loading, error} = useSelector((state)=> state.news)

    useEffect(()=>{
        dispatch(fetchNews())
    },[dispatch])

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error {error}</p>

    return(
        <div>
            {articles.map((article)=>(
                
                    <h3>{article.title}</h3>
                    
            ))}
        </div>
    )
}

export default NewsFeed