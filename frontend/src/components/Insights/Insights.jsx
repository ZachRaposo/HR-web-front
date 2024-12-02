import React, { useState } from 'react';
import './Insights.css';
import Thumbnail1 from '../../assets/thumbnail1.jpg';
import Thumbnail2 from '../../assets/thumbnail2.jpg';
import Thumbnail3 from '../../assets/thumbnail3.jpg';
import { useTranslation } from 'react-i18next';


  
  const Insights = () => {
    const [selectedArticle, setSelectedArticle] = useState(null);
    const {t} = useTranslation();
    const handleReadMore = (id) => {
      setSelectedArticle(articles.find((article) => article.id === id));
    };
    const articles = [
      {
        id: 1,
        title: t('articles.article1.title'),
        summary: t('articles.article1.summary'),
        content: t('articles.article1.content'),
        imageUrl: Thumbnail1, // Replace with relevant image URLs
      },
      {
        id: 2,
        title: t('articles.article2.title'),
        summary: t('articles.article2.summary'),
        content: t('articles.article2.content'),
        imageUrl: Thumbnail2,
      },
      {
        id: 3,
        title: t('articles.article3.title'),
        summary: t('articles.article3.summary'),
        content: t('articles.article3.content'),
        imageUrl: Thumbnail3,
      }
    ];
  
    const handleBack = () => {
      setSelectedArticle(null);
    };
  
    return (
      <div className="insights-conatiner">
        <h2>{t('articles.title')}</h2>
        {selectedArticle ? (
          <div className="article-detail">
            <h3>{selectedArticle.title}</h3>
            <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="article-image" />
            <p>{selectedArticle.content}</p>
            <button className="back-button" onClick={handleBack}>
            ← {t('articles.backButton')}
            </button>
          </div>
          
        ) : (
          <div className="articles-list">
            {articles.map((article) => (
              <div key={article.id} className="article-card">
                <img src={article.imageUrl} alt={article.title} className="article-image" />
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <button onClick={() => handleReadMore(article.id)}>
                  {t('articles.moreButton')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  
  export default Insights;
  
