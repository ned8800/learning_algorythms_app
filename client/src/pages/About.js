import React, { Component } from 'react'
import { Col, Container, Nav, Row, Tab } from 'react-bootstrap'
// import Tab from 'react-bootstrap/Tab'


export default class About extends Component {
  render() {
    return (
      <>
      <Container>
        <Tab.Container id="left-tabs-example" defaultActiveKey="first" >
          <Row>
            <Col sm={3}>
              <Nav variant='pills' className='flex-column mt-2'>
                <Nav.Item>
                  <Nav.Link eventKey="first"> Design </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="second"> Team </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="third"> Programming </Nav.Link>
                </Nav.Item>

              </Nav>
            </Col>
            <Col sm={9}>
              <Tab.Content className='mt-3'>
                <Tab.Pane eventKey="first">
                  <img height="60%" width="60%" alt='*' src='https://a.storyblok.com/f/262429/1280x1920/07372621d1/digital-design.jpg'></img>
                  <p>Anim ut nulla occaecat fugiat id. Enim et ut ipsum culpa deserunt dolore amet labore officia. 
                    Id commodo cillum esse sint irure cupidatat nulla fugiat elit esse.
                    Dolor commodo amet officia deserunt veniam eu nostrud esse labore commodo minim adipisicing.
                    Veniam voluptate irure magna cupidatat consequat. Ea voluptate ut non sit anim magna ea et. 
                    Dolore ad in duis nisi voluptate exercitation sint labore nostrud elit minim deserunt. 
                    Officia sit incididunt et anim adipisicing dolore occaecat eiusmod consequat officia.</p>
                </Tab.Pane>
                <Tab.Pane eventKey="second">
                  <img height="60%" width="60%" alt='*' src='https://www.ringcentral.com/us/en/blog/wp-content/uploads/2022/02/In-person-team-building.jpg'></img>
                  <p>Et excepteur enim cupidatat voluptate aute do mollit. Eu aliquip aliqua sint anim.
                    Fugiat quis aute incididunt aliqua proident incididunt nostrud duis. 
                    Sunt tempor reprehenderit Lorem sit. Incididunt officia consectetur Lorem nulla reprehenderit eu ea.
                    Exercitation labore occaecat dolore magna officia esse culpa veniam. Esse eu amet minim nulla dolor. 
                    Voluptate commodo exercitation ipsum duis aute ipsum sunt minim culpa. 
                    Nisi elit quis id mollit sunt minim dolor duis aliquip cupidatat culpa. 
                    Est in consequat eiusmod sint exercitation Lorem tempor. 
                    Non excepteur laboris nisi mollit eiusmod sit veniam. 
                    Deserunt elit do cillum laboris labore ex et est sint veniam.</p>
                </Tab.Pane>
                <Tab.Pane eventKey="third">
                  <img height="60%" width="60%" alt='*' src='https://cdn.shopify.com/s/files/1/0070/5901/3716/files/coding_background.jpg?v=1688538955'></img>
                  <p>
                    Aute qui veniam nisi est proident Lorem ipsum non tempor cillum do minim et et. 
                    Fugiat culpa fugiat ad laborum commodo ullamco ut mollit non. 
                    Sit dolor sint cupidatat minim. Non culpa dolor dolor dolore incididunt. 
                    Sint in commodo culpa tempor nostrud labore laboris magna. 
                    Ipsum enim elit culpa esse sit ut ea officia aute ad magna do in.

                    Duis do irure duis anim proident. In ut et ex laborum occaecat cillum est. 
                    Et nisi cupidatat dolor mollit sit fugiat qui minim cillum. 
                    Et enim voluptate dolor amet adipisicing fugiat Lorem officia laborum consequat. 
                    Sint eiusmod est aliquip commodo in laborum ut laboris exercitation sint voluptate.
                  </p>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>

        </Tab.Container>
      </Container>
      </>
    )
  }
}
