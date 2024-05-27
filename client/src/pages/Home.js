import React, { Component } from 'react'
import { Button, Card, CardGroup, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default class Home extends Component {
  render() {
    return (
      <>
        <Container>
          <h2 className='text-center m-4'> Выбери свой путь: </h2>
          <CardGroup className='m-2'>
            <Card style={{backgroundColor:"#49d9fc"}} className='m-2'>
              <Card.Body>
                <Card.Title> Редактор markdown </Card.Title>
                <Card.Text> Попробуйте свои силы в написании руководств. Удобный редактор markdown! </Card.Text>
                <Link to="/mdeditor" className='border-0 article-card-link' style={{textDecoration: 'none'}}>
                  <Button variant='primary' className='center'> Открыть редактор </Button>
                </Link>
              </Card.Body>
              <Card.Img variant="bottom" src="https://blog.vantagecircle.com/content/images/2020/08/teamwork-and-team-building.png" alt='*' />
            </Card>

            <Card border='warning' className='m-2' style={{backgroundColor:"#49d9fc"}}>
            <Card.Img variant="top" src="https://openup.fr/wp-content/uploads/2022/08/How-to-motivate-teambuilding1.png" alt='*' />
              <Card.Body>
                <Card.Title> Руководства </Card.Title>
                <Card.Text> Ознакомьтесь с руководствами по графовым алгоритмам. </Card.Text>
                <Link to="/articles" className='border-0 article-card-link' style={{textDecoration: 'none'}}>
                  <Button variant='primary'> Посмотреть руководства </Button>
                </Link>
              </Card.Body>
            </Card>

          </CardGroup>
          {/* </Col> */}
        </Container>
      </>
    )
  }
}
