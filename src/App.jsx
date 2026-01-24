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
import Story from './pages/Story.jsx'
import SearchFunction from './components/SearchFunction.jsx'


function App() {


  return (
   <BrowserRouter>
    <Provider store={store}>
      <MyNav />
      
      <Routes>
        <Route path ='/' element={<NewsFeed />} />
        <Route path ='/Story/:title' element={<Story />} />
        
      </Routes>
      
    </Provider>
    </BrowserRouter>
    
  )
}

export default App
