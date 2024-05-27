import React, { Component } from 'react'

import parse from 'html-react-parser';
import markdownit from 'markdown-it';
import { GetMarkdownByID } from '../hooks/GetMarkdownById';

const md = markdownit({
    html: true,
    linkify: true,
    typographer: true
})

class RenderedMarkdownFileAsHTML extends Component {
    constructor(props) {
        super(props);
        this.state = { mdArticle: "", };
    }

    async componentDidMount() {
        const { id } = this.props;
        const ArticleFile = await GetMarkdownByID(id);

        if(!ArticleFile) {
            console.log("!!!", ArticleFile);
        }
        
        this.setState({ mdArticle: ArticleFile })

    }

    render() {
        const { mdArticle } = this.state;


        return (
            <>
                {parse(`${md.render(`${mdArticle}`)}`)}
            </>
            )
    }
}

export default RenderedMarkdownFileAsHTML;


// function RenderedMarkdownFileAsHTML(pathToMarkdownFile) {
//     const [mdArticle, setPost] = useState('');
//     console.log(pathToMarkdownFile)
//     useEffect(() => {
//         import(`../markdown/Обход_графа.md`)
//         .then(res => {
//             fetch(res.default)
//             .then(res => res.text())
//             .then(res => setPost(res));


//         })
//         .catch(err => console.log(err));
//     });

//     return (parse(`${md.render(`${mdArticle}`)}`));

// }

// export default RenderedMarkdownFileAsHTML;


// // const url = "http://localhost:3001";
// // const opts = {
// //   method: "POST",
// //   headers: { "Content-Type": "application/json" },
// //   body: JSON.stringify({ query })
// // };
// // await fetch(url, opts)
// //   .then(res => res.json())
// //   .then(data => this.setState({
// //     photographers: data
// //   }))
// //   .catch(console.error);
// // }