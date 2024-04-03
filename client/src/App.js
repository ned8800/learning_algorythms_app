import React from 'react';
import Users from './Users';
import Content from './Content';

function App() {
    return (
        <div className="App" style={{ display: 'flex', justifyContent: 'center', 
        alignItems: 'center', flexDirection: 'column', width: '60wv', overflow: 'hidden'}}>
            {/* <Users /> */}
            <Content />
        </div>
    );
}
export default App;
