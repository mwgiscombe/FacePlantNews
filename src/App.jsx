import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import store from './store/store.js'
import { Provider } from 'react-redux'
import NewsFeed from './components/News.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import MyNav from './components/MyNav.jsx'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { BrowserRouter } from 'react-router-dom'
import {Routes, Route} from 'react-router-dom'
import ReadLaterSideBar from './components/ReadLater.jsx'

function App() {


  return (
   <BrowserRouter>
    <Provider store={store}>
      <MyNav />
      <Container>
        <Row>
          <Col xs={9}>
            <NewsFeed />
          </Col>
          <Col xs={3}>
            <ReadLaterSideBar />
          </Col>
     </Row>
     </Container>
    </Provider>
    </BrowserRouter>
    
  )
}

export default App
