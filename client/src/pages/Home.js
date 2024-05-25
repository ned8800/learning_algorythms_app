import React, { Component } from 'react'
import { Button, Card, CardGroup, Container } from 'react-bootstrap'

export default class Home extends Component {
  render() {
    return (
      <>
        <p> Home </p>

        <Container>
          <h2 className='text-center m-4'> Команда </h2>
          <CardGroup className='m-2'>
            <Card bg="success" className='m-2'>
              <Card.Img variant="top" src="https://www.businessmanager.in/wp-content/uploads/2022/04/Effective-Team-Work.jpg" alt='*' />
              <Card.Body>
                <Card.Title> Developers </Card.Title>
                <Card.Text> Aliqua amet do id cillum. Eu do dolor occaecat ex. </Card.Text>
                <Button variant='primary'> О команде </Button>
              </Card.Body>
            </Card>

            <Card style={{backgroundColor:"#49d9fc"}} className='m-2'>
              <Card.Body>
                <Card.Title> Developers </Card.Title>
                <Card.Text> Aliqua amet do id cillum. Eu do dolor occaecat ex. </Card.Text>
                <Button variant='primary'> О команде </Button>
              </Card.Body>
              <Card.Img variant="bottom" src="https://blog.vantagecircle.com/content/images/2020/08/teamwork-and-team-building.png" alt='*' />
            </Card>

            <Card border='warning' className='m-2'>
            <Card.Img variant="top" src="https://openup.fr/wp-content/uploads/2022/08/How-to-motivate-teambuilding1.png" alt='*' />
              <Card.Body>
                <Card.Title> Developers </Card.Title>
                <Card.Text> Aliqua amet do id cillum. Eu do dolor occaecat ex. </Card.Text>
                <Button variant='primary'> О команде </Button>
              </Card.Body>
            </Card>

          </CardGroup>
          {/* </Col> */}
        </Container>
      </>
    )
  }
}
