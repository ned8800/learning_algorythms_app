// import React, { Component } from 'react'

// export class Article extends Component {
//   render() {
//     return (
//       <div>Article</div>
//     )
//   }
// }

// export default Article

import { useParams } from 'react-router-dom';
import { GetArticleByID } from '../hooks/GetArticleByID';

import React, { Component } from 'react';
import Content from '../components/Content';

export class Article extends Component {
    render() {
        const { id } = this.props; // Получаем id из параметров маршрута
        console.log(id)

        const item = GetArticleByID(id); // Ищем товар по id
        
        console.log(item)
        if (!item) {
            return <div>Article not found</div>;
        }

        return (
            <>
            <Content />
            </>
        );
    }
}
// export default Article;

export const MyArticleWithParams = () => {
    const { id } = useParams();
    return <Article id={id} />;
};
// export default MyArticleWithParams;




