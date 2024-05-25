import React from 'react';
import { Button } from 'react-bootstrap'

import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './components/header';
import './App.css'
import Items from './components/Items';

// import Users from './components/Users';
// import Content from './components/Content';

class App extends React.Component {
    constructor(props) {
        super(props)
        this.state = { 
            items: [
                {
                    id: 1,
                    title: "article 1",
                    description: "Elit anim laborum reprehenderit ex proident anim cillum consequat anim ea.",
                    img: "https://contenthub-static.grammarly.com/blog/wp-content/uploads/2019/08/August-blog-header-Amplification-437x233.png"
                },
                {
                    id: 2,
                    title: "article №2",
                    description: "Magna exercitation nostrud ex reprehenderit sint veniam cupidatat aliquip ex est veniam."
                }
            ]
         }
    }

    render() {
        return (
            <>
                <Header></Header>
                



                <h1 style={{marginTop: 60}}>Hi world</h1>
                <Button variant='primary' > button </Button>
            
                {/* <Users> </Users> */}
                
                <div className="App" style={{ display: 'flex', justifyContent: 'center', 
                alignItems: 'center', flexDirection: 'column', width: '60wv', overflow: 'hidden'}}>
                    
                    {/* <Content /> */}
                </div>

                <Items items={this.state.items} />
            </>
        );
    }
}
export default App;


{/* <div>
    <h1>{item.title}</h1>
    <p>Details about item {item.id} </p>
    <p> {item.description} </p>
</div> */}