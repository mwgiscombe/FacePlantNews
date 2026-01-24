import Carousel from 'react-bootstrap/Carousel';
import { filteredArticles } from "../store/selectors/searchSelector";
import { useSelector } from 'react-redux';
import fire from '../assets/fire.jpeg'
import { Container, Row, Col } from 'react-bootstrap';
function MyCarousel() {
  const finalArticles = useSelector(filteredArticles);
    const CarArticles = [...finalArticles]
  return (
    <Carousel className='my-4 shadow'>
        <Carousel.Item className='slideItem defaultSlide text-center align-items-center justify-content-center' style={{
            'backgroundImage': `url(${fire})`,
            'backgroundSize': 'cover',
            'backgroundPosition': 'center'
        }}><Row>
           <Col xs={10} lg={6} className='mx-auto'><div className='rounded defaultText shadow mx-auto p-5'><h4>Escape the Horrors of the News</h4>
            <h1>FacePalmNews</h1></div> </Col>
            </Row>
        </Carousel.Item>
      {CarArticles.map((article, index) => (
        <Carousel.Item key={index}>
            <Row className="slideItem d-flex flex-row justify-content-between align-items-center">
  <Col xs={6} lg={6} className="slideTitle p-4">
    <h2>{article.title}</h2>
  </Col>

  <Col xs={6} lg={6}>
    <img src={article.image} alt={article.title} className="img-fluid" />
  </Col>
</Row>

      </Carousel.Item>
      
      ))}
    </Carousel>
  );
}

export default MyCarousel;
