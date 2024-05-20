import React from 'react';
// import Users from './Users';
import Content from './Content';
import { Button } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {
    return (
        
        <div>
            <Button variant='primary' > button </Button>
        

            <div className="App" style={{ display: 'flex', justifyContent: 'center', 
            alignItems: 'center', flexDirection: 'column', width: '60wv', overflow: 'hidden'}}>
                {/* <Users /> */}
                <Content />

                
            </div>
        </div>
    );
}
export default App;
