import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../store/actions/news";
import { addToFavorites, Hide, ReadLater } from "../store/actions/articleActions";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import stillClock from '../assets/clock.png'



function NewsFeed(){
    
    const fullState = useSelector(state => state); console.log("FULL STATE:", fullState);
   const favorites = useSelector(state=> state.articleActions.favorites)
   console.log(favorites)
   const readLater = useSelector(state => state.articleActions.readLater)


   
    const dispatch = useDispatch()
    const {articles, loading, error} = useSelector((state)=> state.news)
    const hidden = useSelector(state=>state.articleActions.hidden)
    const visibleArticles = articles.filter( article => !hidden.some(h => h.title === article.title) );
    
    useEffect(()=>{
        dispatch(fetchNews())
    },[dispatch])

   

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error {error}</p>

    return(
        <Container fluid>
            <Row className='d-flex my-3'>
            {visibleArticles.map((article)=>(
                <Col xs={6}>
                    <Card className="my-2">
                        <div className='cardTopOptions d-flex justify-content-between bg-light p-1'>
                            <div onClick={()=>dispatch(Hide(article))}>x</div>
                            <div onClick={()=>dispatch(ReadLater(article))}>{readLater.includes(article) ? 'added' : <img className='stillclock' src={stillClock} />} </div>
                        </div>
                        <div className="card_content p-3">
                            <h3>{article.title}</h3>
                            <p>{article.description}</p>
                        </div>
                        <div className="cartBottomOptions d-flex justify-content-between p-1">
                            <div onClick={()=>dispatch(ReadLater(article))}>Read Later</div>
                        </div>
                    </Card>
                </Col>
            ))}
            </Row>
        </Container>
    )
}

export default NewsFeed