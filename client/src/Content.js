import React, {useEffect, useState} from "react";

import parse from 'html-react-parser';

import markdownit from 'markdown-it';

const md = markdownit({
    html: true,
    linkify: true,
    typographer: true
  })

function Content() {
    const fileName="Обход_графа.md";

    const [post, setPost] = useState('');

    useEffect(() => {
        import(`./markdown/${fileName}`)
        .then(res => {
            fetch(res.default)
            .then(res => res.text())
            .then(res => setPost(res));


        })
        .catch(err => console.log(err));
    });

    const result = md.render(`${post}`);
    // const result = md.render('# markdown-it rulezz!');
    const fin = parse(`${result}`)
    return (
        // <div dangerouslySetInnerHTML={{ __html: `${result}` }} />
        <div>
            {fin}
        </div>
    )
}

export default Content;
