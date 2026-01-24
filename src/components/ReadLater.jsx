import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../store/actions/news";
import { addToFavorites, Hide } from "../store/actions/articleActions";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { ReadLater, RemoveFromReadLater } from "../store/actions/articleActions";
import '../App.css'
function ReadLaterSideBar(){
    console.log("ReadLaterSideBar rendered");

    const dispatch = useDispatch()
    const readLater = useSelector(state=> state.articleActions.readLater)
    
    return(
        <Col xs={3} >
           <div className="readLater" style={{ border: '5px solid red' }}>

            <h3 className="text-center">Read Later</h3>
            {readLater.length > 0 ?  
            <div>
                {readLater.map((article) =>(
                    <div>
                        <div onClick={()=>dispatch(RemoveFromReadLater(article))}>x</div>
                        {article.title}
                        <hr />
                    </div>
                ))}
            </div> : 'Your Saved Articles will Appear here'}
            </div>
        </Col>
    )
}

export default ReadLaterSideBar