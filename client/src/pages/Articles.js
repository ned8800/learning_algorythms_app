import React, { Component } from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import './Articles.css'

const styles={
  cardStyle:{
     'flexDirection': 'row',
     'alignItems': 'center',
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
          <Col md="12">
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
        </Row>
      </Container>

      
      </>
    )
  }
}
