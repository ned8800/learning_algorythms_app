import React, { Component } from 'react'
import { Button, Container, Form } from 'react-bootstrap'
import './Contacts.css'


export default class Contacts extends Component {
  render() {
    return (
      <>
      <Container className="contact-us-form-container">
        <h1 className="text-center"> Свяжитесь с нами </h1>
        <Form>
          <Form.Group controlId='formBasicEmail'>
            <Form.Label> адрес электронной почты </Form.Label>
            <Form.Control type="email" placeholder="введите адрес электронной почты" />
            {/* <Form.Control type="email" placeholder="name@example.com" /> */}
            <Form.Text>
              Мы не отправляем ваши данные третьим лицам.
            </Form.Text>
          </Form.Group>

          <Form.Group controlId='formBasicPassword'>
            <Form.Label> Введите ваш текст сюда </Form.Label>
            <Form.Control as="textarea" rows="3" />
          </Form.Group>
          
          <Form.Group controlId='formBasicCheckbox'>
            <Form.Check type='checkbox' label="Check it out"></Form.Check>
          </Form.Group>

          <Button variant="primary" type="submit"> Отправить </Button>
        </Form>
      </Container>
      </>
    )
  }
}
