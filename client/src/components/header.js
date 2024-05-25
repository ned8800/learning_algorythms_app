import React, { Component } from "react";
import { Container, Navbar, Nav, Form, FormControl, Button } from "react-bootstrap";
import logoIcon from '../images/LA-logo.png'
import './header.css'
import { Route, Routes, BrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contacts from "../pages/Contacts";
import Articles from "../pages/Articles";
import { MyArticleWithParams } from "../pages/Article";

export default class Header extends Component {
    render() {
        return (
            <>
                <Navbar collapseOnSelect fixed="top" expand="md" bg="dark" variant="dark" className="header-navbar sticky-nav"> 
                    <Container>
                        <Navbar.Brand href="/" className="mt-2">
                            <img
                            src={logoIcon}
                            height="30"
                            width="30"
                            className="d-inline-blc align-top"
                            alt="LOGO"
                            ></img> Learning Algorithms
                        </Navbar.Brand>
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" ></Navbar.Toggle>
                        <Navbar.Collapse id="responsive-navbar-nav" className="mt-2">
                            <Nav className="ms-auto">
                                <Form className="d-flex" >
                                    <FormControl type="text" placeholder="Поиск" className="me-sm-2"/> 
                                    <Button variant="outline-info" > Искать </Button>
                                </Form>
                                <Nav.Link href="/">Home</Nav.Link>
                                <Nav.Link href="/about">About</Nav.Link>
                                {/* <Nav.Link href="/contacts">Contacts</Nav.Link> */}
                                <Nav.Link href="/articles">Articles</Nav.Link>
                            </Nav>
                            
                        </Navbar.Collapse>
                    </Container>
                    
                </Navbar>
                
                <BrowserRouter>
                    <Routes>
                        <Route path="*" element={<Home />}/>

                        <Route exact path='/' element={<Home />}/>

                        <Route exact path='/about' element={<About />}/>

                        <Route exact path='/contacts' element={<Contacts />}/>

                        <Route exact path='/articles' element={<Articles />}/>

                        <Route path="/article/:id" element={<MyArticleWithParams />} />

                    </Routes>
                </BrowserRouter>
            </>
        );
    }
}