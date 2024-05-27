import React from "react";
import Editor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import markdownit from 'markdown-it';
import { useParams } from "react-router";
import { GetMarkdownByID } from "../hooks/GetMarkdownById";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const markdownIt = markdownit({
  html: true,
  linkify: true,
  typographer: true
})

export default  function  MarkdownEditor() {
  const { id } = useParams();
  let innerMDText = "Пишите markdown текст здесь";

  if (!id) {
    console.log(id);
  }

  const mdEditor = React.useRef(null);
  const [value, setValue] = React.useState(innerMDText);

  

  const handleClick = () => {
    if (mdEditor.current) {
      alert(mdEditor.current.getMdValue());
    }
  };

  async function handleGetDataClick() {
    if (id) {
      await GetMarkdownByID(id).then((text) => {
        setValue(text);
      });
    }
  };

  const handleEditorChange = ({ html, text }) => {
    const newValue = text.replace(/\d/g, "");

    setValue(newValue);
  };


  return (
    <div className=" MarkdownEditor">
      <Link to="/" style={{textDecoration: 'none'}}> <Button className="m-2" variant="primary"> Выйти из редактора </Button> </Link>
      <Button onClick={handleGetDataClick} className="m-2" variant="primary" style={{ visibility: (!id) ? "hidden" : "visible" }}> Загрузить текст статьи </Button>
      <Editor
        ref={mdEditor}
        value={value}
        style={{
          height: "500px"
        }}
        onChange={handleEditorChange}
        renderHTML={text => markdownIt.render(text)}
      />

      <Button onClick={handleClick} className="m-2" variant="primary" style={{ visibility: (!id) ? "hidden" : "visible" }}> Отправить изменения </Button>
    </div>
  );
}

export  function MarkdownEditorWithParams() {
  const { id } = useParams();

  const ArticleMDTextFile = GetMarkdownByID(id);
  console.log(ArticleMDTextFile)

  return <MarkdownEditor ArticleFile={ArticleMDTextFile} />;
};
