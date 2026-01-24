import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import facePalm from '../assets/facepalm.png'
import { useDispatch, useSelector } from 'react-redux';
import { searchTerm, facePalmsRating } from '../store/actions/search'
import Form from 'react-bootstrap/Form';
import { Row, Col } from 'react-bootstrap';


function MyNav() {
  const term = useSelector((state)=>state.search.searchTerm)
  const dispatch = useDispatch()
  return (
    <Container fluid className='p-2 align-items-center justify-content-center'>
    <Navbar expand="lg" className="bg-white navbar w-75 mx-auto" >
      <Container fluid>
        <Navbar.Brand className='navbarBrand d-flex flex-row justify-content-center align-items-center' href="#home"><img src={facePalm} className='logo p-1' />
        <div className='d-flex flex-column ms-4'><h2 className='gradientText'>FacePalmNews</h2><h5 className='gradientText small'>Get Your Fix of Stupid News</h5></div>
        </Navbar.Brand>
        
      </Container>
    </Navbar>
    </Container>
  );
}

export default MyNav;