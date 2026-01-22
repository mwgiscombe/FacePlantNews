import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../store/actions/news";
import { addToFavorites, Hide } from "../store/actions/articleActions";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { ReadLater } from "../store/actions/articleActions";

function ReadLaterSideBar(){
    const dispatch = useDispatch()
    const readLater = useSelector(state=> state.articleActions.readLater)
    
    return(
        <div>
            <h3 className="text-center">Read Later</h3>
            {readLater.length > 0 ?  
            <div>
                {readLater.map((article) =>(
                    <div>
                        <div onClick={(article)=>readLater.filter(article)}>x</div>
                        {article.title}
                        <hr />
                    </div>
                ))}
            </div> : 'Your Saved Articles will Appear here'}
        </div>
    )
}

export default ReadLaterSideBar