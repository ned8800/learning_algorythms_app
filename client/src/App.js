import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './components/header';
import './App.css'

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
                
            </>
        );
    }
}
export default App;
