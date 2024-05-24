import React, { Component } from "react";
import { Container, Navbar, Nav, Form, FormControl, Button } from "react-bootstrap";
import logoIcon from '../images/LA-logo.png'
import './header.css'

export default class Header extends Component {
    render() {
        return (
            <>
                <Navbar collapseOnSelect fixed="top" expand="md" bg="dark" variant="dark" className="header-navbar"> 
                    <Container>
                        <Navbar.Brand href="/">
                            <img
                            src={logoIcon}
                            height="30"
                            width="30"
                            className="d-inline-blc align-top"
                            alt="LOGO"
                            ></img>
                            Learning Algorithms
                        </Navbar.Brand>
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" ></Navbar.Toggle>
                        <Navbar.Collapse id="responsive-navbar-nav">
                            <Nav className="ms-auto">
                                <Nav.Link href="/">Home</Nav.Link>
                                <Nav.Link href="/about">About</Nav.Link>
                                <Nav.Link href="/contacts">Contacts</Nav.Link>
                                <Nav.Link href="/blog">Blog</Nav.Link>
                            </Nav>
                            <Form className="d-flex" >
                                <FormControl type="text" placeholder="Search" className="ms-sm-2"/> 
                                <Button variant="outline-info" > Search </Button>
                            </Form>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>
            </>
        );
    }
}