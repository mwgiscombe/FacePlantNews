import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../store/actions/news";
import { addToFavorites, Hide, ReadLater, RemoveFromReadLater } from "../store/actions/articleActions";
import { searchTerm } from '../store/actions/search'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import stillClock from '../assets/clock.png'
import facePalm from '../assets/facepalm.png'
import emailjs from '@emailjs/browser';
import Modal from 'react-bootstrap/Modal';
import { useState } from "react";
import Form from 'react-bootstrap/Form';
import { filteredArticles } from "../store/selectors/searchSelector";
import { Link } from "react-router-dom";
import SearchFunction from "./SearchFunction";
import remove from '../assets/remove.png'
import add from '../assets/add.png'
import added from '../assets/added.png'
import MyCarousel from "./Carousel";





function NewsFeed(){
    const [show, setShow] = useState(false);
    const [show2, setShow2] = useState(false)
    const [currentArticle, setCurrentArticle]= useState(null)
    const [toEmail, setToEmail] = useState('')
    const [toName, setToNaem] = useState('')
    const [fromName, setFromName] = useState('')
    const finalArticles = useSelector(filteredArticles)

  const handleClose = () => setShow(false);
  const handleClose2 = () => setShow2(false)
  const handleShow2 = () => setShow2(true)
  const handleShow = (article) => {
    setShow(true);
    setCurrentArticle(article)
  }


    function sendEmail(message_content) {
        emailjs.send(
          "service_h05y8w6",
          "template_vpxgkpu",
          {
            to_email: toEmail,
            from_name: fromName,
            message: message_content,
            article_title: "Weird Crime of the Day"
          },
          "FMbntlyZtvsMVTKvU"
        )
        .then((res) => {
          console.log("SUCCESS!", res.status, res.text);
        })
        .catch((err) => {
          console.log("FAILED...", err);
        });
        handleClose();
        setFromName('')
        setToEmail('')
      }
    
    const fullState = useSelector(state => state); console.log("FULL STATE:", fullState);
   const favorites = useSelector(state=> state.articleActions.favorites)
   console.log(favorites)
   const readLater = useSelector(state => state.articleActions.readLater)


   
    const dispatch = useDispatch()
    const {articles, loading, error} = useSelector((state)=> state.news)
    const hidden = useSelector(state=>state.articleActions.hidden)
    const visibleArticles = articles.filter( article => !hidden.some(h => h.title === article.title) );

    // const visibleArticles = articles
    //         .filter(article =>{
    //             const matchesSearch = 

    //         })
    
    useEffect(()=>{
        dispatch(fetchNews())
    },[dispatch])

   

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error {error}</p>

    function getFirstHref(html) { const doc = new DOMParser().parseFromString(html, "text/html") 
        const a = doc.querySelector("a") 
        return a ? a.href : null }

    return(
        <Container>
            {/* Send Email Modal */}
              <Modal show={show} onHide={handleClose}>
                    <Modal.Header closeButton>
                    <h3>Share {currentArticle?.title}</h3>
                    </Modal.Header>
                    <Modal.Body><Form><Form.Label>Send to:</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" value={toEmail} onInput={(i)=>{setToEmail(i.target.value)}} />
                    <Form.Label>Your Name:</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" value={fromName} onInput={(i)=>{
                        setFromName(i.target.value)}}   /></Form></Modal.Body>
                    <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={()=>{sendEmail(`${currentArticle.title}: ${currentArticle.description}`)}}>
                        Send!
                    </Button>
                    </Modal.Footer>
                 </Modal>
                 <MyCarousel />
                 <SearchFunction />
            <Row className='d-flex my-3'>
                <Col xs={12} lg={9}>
                <Row className='d-flex'>
            {finalArticles.length >0? finalArticles.map((article)=>(
                <Col xs={12} lg={6}>
                    <Card className="my-2 newsCard justify-content-between">
                        <div className='cardTop d-flex flex-column justify-content-between' style={{
                            "backgroundImage": `url(${article.image})`
                        }}>
                        
                        <div className='cardTopOptions d-flex justify-content-between p-2 shadow-sm bg-white'>
                            <div onClick={()=>dispatch(Hide(article))}><img className='removeX' src={remove} /></div>
                            <div onClick={()=>{
                                if(readLater.includes(article)){
                                dispatch(RemoveFromReadLater(article))}
                                else{
                                    dispatch(ReadLater(article))

                                }
                            }
                            }>{readLater.includes(article) ? <img className='stillclock' src={added} /> : <img className='stillclock' src={add} />} </div>
                        </div>
                        
                        <h3 className="text-center w-75 mx-auto p-2 rounded artTit">{article.title}</h3>
                        </div>
                        <div className="card_content p-3 items-align-center justify-content-center d-flex flex-column">
                        

                            <p>{article.description.slice(0,200)}...</p>
                        </div>
                        <div className="cardBottomOptions d-flex justify-content-between p-2">
                            <div className="rounded bg-light p-1 shadow-sm">
                                
                        {Array.from({ length: article.rating }, (_, i) => ( <img key={i} className="facePalmIcon" src={facePalm} /> ))}
                        </div>
                        <div class='d-flex flex-row gap-2'>
                        <Button className="shareButton shadow-sm" variant="light" onClick={()=>{handleShow(article)}}>
                              Share
                         </Button>
                         <Link className='btn gradientButton shadow-sm text-white' to={`/Story/${article.title}`}>View</Link>
                         </div>
                            
                           
                        </div>
                    </Card>
                </Col>
                
            )): <h2 className='none text-white text-center my-5'>No Articles Found!</h2>}
            </Row>
            </Col>
            <Col xs={12} lg={3} className='readLater p-2'>
            <h3 className="text-center gradientText">Read Later</h3>
            {readLater.length > 0 ?  
            <div className='d-flex flex-column gap-3'>
                {readLater.map((article) =>(
                    <div className='d-flex readLaterCard flex-row justify-content-between p-1 shadow-sm gap-1'>
                        
                        <img className='articleThumbnail' src={`${article.image}`} />
                        <div className="d-flex flex-column">
                            <div className='align-self-end' onClick={()=>dispatch(RemoveFromReadLater(article))}><img className='removeX ' src={remove} /></div>
                        {article.title}</div>
                        <hr />
                    </div>
                ))}
            </div> : 'Your Saved Articles will Appear here'}
        </Col>
            </Row>
        </Container>
    )
}

export default NewsFeed