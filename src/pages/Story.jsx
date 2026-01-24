import React from 'react'

import Image from 'react-bootstrap/Image';
import { Container, Row, Col, Button } from "react-bootstrap";
import { useParams } from 'react-router-dom'
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { useEffect } from 'react';
import {Link } from 'react-router-dom'
import { filteredArticles } from "../store/selectors/searchSelector";
import { useSelector } from 'react-redux';
import facePalm from '../assets/facepalm.png'

function Story() {
    const {title} = useParams()
    const finalArticles = useSelector(filteredArticles)
    const story =  finalArticles.find(s=> s.title === title)
  return (
    <Container className='my-3 storyBody p-4'>
        <Link to='/'>Back</Link>
        <h1>
      {story.title}
      </h1>
      Source: {story.link}
      <hr />
      <Row>
      <Col xs={12} lg={6} className='storyImage'><img src={`${story.image}`} /></Col>
      <Col xs={12} lg={6}><div dangerouslySetInnerHTML={{ __html: story.content }} /></Col>
      <hr></hr>
      </Row>
      <div class='d-flex flex-row w-100 gap-2 align-items-center justify-content-between'>
            <div class='d-flex flex-row gap-2 align-items-center'>
                <h5>Current FacePalms:</h5>
                {Array.from({ length: story.rating }, (_, i) => ( <img key={i} className="facePalmIcon_story" src={facePalm} /> ))}({story.rating}) 
            </div>
            <div class='d-flex flex-row gap-2 align-items-center'>
                <h5>Rate: </h5>
                <Form.Select aria-label="Default select example"  >
                <option value='0' default>Assign FacePalms</option>
                <option value="1">1 FacePalm</option>
                <option value="2">2 FacePalms</option>
                <option value="3">3 FacePalms</option>
                <option value="4">4 FacePalms</option>
                <option value="5">5 FacePalms</option>
            </Form.Select>
            </div>
        </div>
        
    </Container>
  )
}

export default Story
