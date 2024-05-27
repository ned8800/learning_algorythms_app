import { useParams } from 'react-router-dom';
import { GetArticleByID } from '../hooks/GetArticleByID';

import React, { Component } from 'react';

import './Article.css'
import RenderedMarkdownFileAsHTML from '../components/RenderedMarkdownFileAsHTML';


export class Article extends Component {
    render() {
        const { id } = this.props; // Получаем id из параметров маршрута

        const item = GetArticleByID(id); // Ищем товар по id

        if (!item) {
            return <div>Article not found</div>;
        }

        return (
            <>
            <div className="markdown-content-block">
                <RenderedMarkdownFileAsHTML id={id} />
            </div>
            
            </>
        );
    }
}

export const ArticleWithParams = () => {
    const { id } = useParams();
    return <Article id={id} />;
};
