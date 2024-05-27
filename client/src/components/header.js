import React, { Component } from "react";
import { Container, Navbar, Nav, Form, FormControl, Button } from "react-bootstrap";
import logoIcon from '../images/LA-logo.png'
import './header.css'

export async function HandleSearchClick(title) {
    // Находим элемент FormControl по его классу
    const formControl = document.querySelector('.my-search-form');

    // Если элемент найден, получаем его значение
    if (formControl) {
        const value = formControl.value;
        console.log('Содержимое FormControl:', value);

        try {
            const response = await fetch('http://127.0.0.1:8000/articles');
            // Ожидание преобразования ответа в формат JSON
            const articlesData = await response.json();
            // Использование полученных данных
            console.log(articlesData);
    
            const foundArticle = await articlesData.find(item => item.title.includes(value));
    
            // После успешного завершения операции, переход по указанному URL
            window.location.href = `/article/${foundArticle.id}`;
        } catch (error) {
            // Обработка ошибок
            console.error('Ошибка при загрузке данных:', error);
        }
    }


}
  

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
                                <Form className="d-flex" onSubmit={HandleSearchClick}>
                                    <FormControl type="text" placeholder="Поиск" className="me-sm-2 my-search-form" /> 
                                    <Button variant="outline-info" onClick={HandleSearchClick}> Искать </Button>
                                </Form>
                                <Nav.Link href="/">Главная</Nav.Link>
                                <Nav.Link href="/mdeditor">Редактор markdown</Nav.Link>
                                {/* <Nav.Link href="/contacts">Contacts</Nav.Link> */}
                                <Nav.Link href="/articles"> Статьи </Nav.Link>
                            </Nav>
                            
                        </Navbar.Collapse>
                    </Container>
                    
                </Navbar>
                
            </>
        );
    }
}