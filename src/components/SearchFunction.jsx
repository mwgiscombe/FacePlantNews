import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import facePalm from '../assets/facepalm.png'
import { useDispatch, useSelector } from 'react-redux';
import { searchTerm, facePalmsRating, clearFilters } from '../store/actions/search'
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';
import {Row, Col} from 'react-bootstrap'

function SearchFunction() {
  const term = useSelector((state)=>state.search.searchTerm)
  const dispatch = useDispatch()
  const rating = useSelector((state)=> state.search.facePalmsRating)
  return (
    <Container fluid>
        <Row className='w-100 mx-auto'>
            <Col xs={12} lg={6} className='my-1'>
            <Form.Control
                type="text"
                id="searchInput"
                
                value = {term}
                placeholder = 'Search'
                onChange={(i)=>dispatch(searchTerm(i.target.value))}
                className='mx-auto'
                
              /></Col>
              <Col xs={12} lg={4} className='my-1'>
              <Form.Select aria-label="Default select example" value={rating}
              onChange={(i)=> dispatch(facePalmsRating(i.target.value))}>
                <option value='0' default>Minimum Number of FacePalms</option>
                <option value="1">1 FacePalm</option>
                <option value="2">2 FacePalms</option>
                <option value="3">3 FacePalms</option>
                <option value="4">4 FacePalms</option>
                <option value="5">5 FacePalms</option>
            </Form.Select>
            </Col>
            <Col xs={12} lg={2}>
            <Button variant='warning' onClick={()=>dispatch(clearFilters())} className='my-1'>Clear</Button>
            </Col>
            </Row>
            </Container>
          
  );
}

export default SearchFunction;