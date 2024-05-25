import React, { Component } from 'react'
import { Card, Col, Container, ListGroup, Row } from 'react-bootstrap'

import './Articles.css'
import { Link } from 'react-router-dom'

const styles={
  cardStyle:{
     'flexDirection': 'row',
     'alignItems': 'center',
    //  'margin': '5px'
  },
  cardImgStyle: {
    width: '150px',
    height: '150px',
}
}

export default class Articles extends Component {
  render() {
    return (
      <>
      <Container>
        <Row>
          <Col md="9">
            <Link to="/article/1" className='border-0 article-card-link' style={{textDecoration: 'none'}}>
              <Card style={styles.cardStyle} className='m-5 article-card'>
                  <Card.Img style={styles.cardImgStyle}
                  className="ms-3"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/800px-JavaScript-logo.png"
                  alt="Product Imag"
                  />
                  <Card.Body>
                      <h5> Blog post </h5>
                      <p> Lorem minim duis minim deserunt. Deserunt ullamco eiusmod voluptate nisi eiusmod incididunt.
                        Adipisicing nisi amet cillum cupidatat quis. Officia veniam aute Lorem anim eu minim laborum amet excepteur eiusmod sit.
                      </p>
                  </Card.Body>
              </Card>
            </Link>

            <Link to="/article/2" className='border-0 article-card-link' style={{textDecoration: 'none'}}>
              <Card style={styles.cardStyle} className='m-5 article-card'>
                  <Card.Img style={styles.cardImgStyle}
                  className="ms-3"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/800px-JavaScript-logo.png"
                  alt="Product Imag"
                  />
                  <Card.Body>
                      <h5> Blog post </h5>
                      <p> Lorem minim duis minim deserunt. Deserunt ullamco eiusmod voluptate nisi eiusmod incididunt.
                        Adipisicing nisi amet cillum cupidatat quis. Officia veniam aute Lorem anim eu minim laborum amet excepteur eiusmod sit.
                      </p>
                  </Card.Body>
              </Card>
            </Link>

            <Link to="/article/3" className='border-0 article-card-link' style={{textDecoration: 'none'}}>
              <Card style={styles.cardStyle} className='m-5 article-card'>
                  <Card.Img style={styles.cardImgStyle}
                  className="ms-3"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/800px-JavaScript-logo.png"
                  alt="Product Imag"
                  />
                  <Card.Body>
                      <h5> Blog post </h5>
                      <p> Lorem minim duis minim deserunt. Deserunt ullamco eiusmod voluptate nisi eiusmod incididunt.
                        Adipisicing nisi amet cillum cupidatat quis. Officia veniam aute Lorem anim eu minim laborum amet excepteur eiusmod sit.
                      </p>
                  </Card.Body>
              </Card>
            </Link>
          </Col>

          <Col md="3">
            <h5 className='text-center mt-5'> Categories </h5>
            <Card>
              <ListGroup variant='flash'>
                <ListGroup.Item> Html/css </ListGroup.Item>
                <ListGroup.Item> C++ </ListGroup.Item>
                <ListGroup.Item> Python </ListGroup.Item>
              </ListGroup>
            </Card>

            <Card className='mt-3' bg="light">
              <Card.Body>
                <Card.Title> Site Widget </Card.Title>
                <Card.Text> Quis exercitation mollit ipsum irure. </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      
      </>
    )
  }
}
