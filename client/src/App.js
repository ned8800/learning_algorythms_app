import React from 'react';
import Users from './Users';
import Content from './Content';

import { Button } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './components/header';
import './App.css'

class App extends React.Component {
    render() {
        return (
            <>
                <Header></Header>
                
                <h1 style={{marginTop: 60}}>Hi world</h1>

                
                
                <Button variant='primary' > button </Button>
            
                <Users> </Users>
                
                <div className="App" style={{ display: 'flex', justifyContent: 'center', 
                alignItems: 'center', flexDirection: 'column', width: '60wv', overflow: 'hidden'}}>
                    
                    <Content />
                </div>
            </>
        );
    }
}
export default App;
