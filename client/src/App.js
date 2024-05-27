import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './components/header';
import './App.css'
import PagesRouter from './hooks/PagesRouter';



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
                <PagesRouter />

            </>
        );
    }
}
export default App;





// /////////////////

// import React from "react";
// import Editor from "react-markdown-editor-lite";
// import ReactMarkdown from "react-markdown";
// import "react-markdown-editor-lite/lib/index.css";

// import markdownit from 'markdown-it';


// const md = markdownit({
//     html: true,
//     linkify: true,
//     typographer: true
// })

// export default function App() {
//   const mdEditor = React.useRef(null);
//   const [value, setValue] = React.useState("xxx");

//   const handleClick = () => {
//     if (mdEditor.current) {
//       alert(mdEditor.current.getMdValue());
//     }
//   };

//   const handleEditorChange = ({ html, text }) => {
//     const newValue = text.replace(/\d/g, "");
//     console.log(newValue);
//     setValue(newValue);
//   };

//   return (
//     <div className="App">
//       <button onClick={handleClick}>Get value</button>
//       <Editor
//         ref={mdEditor}
//         value={value}
//         style={{
//           height: "500px"
//         }}
//         onChange={handleEditorChange}
//         renderHTML={text => md.render(text)}
//       />
//     </div>
//   );
// }
