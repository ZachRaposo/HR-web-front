import React, { useState } from 'react';
import './Insights.css';
const articles = [
    {
      id: 1,
      title: 'The Future of HR in a Globalized World',
      summary: 'Explore the trends shaping HR in global markets.',
      content: 'In this article, we dive deep into how HR practices are evolving...',
      imageUrl: 'https://via.placeholder.com/300x150', // Replace with relevant image URLs
    },
    {
      id: 2,
      title: 'Remote Work and Employee Engagement',
      summary: 'Discover strategies for keeping remote teams motivated.',
      content: 'Remote work has transformed how companies operate, requiring new approaches...',
      imageUrl: 'https://via.placeholder.com/300x150',
    },
    {
      id: 3,
      title: 'Diversity and Inclusion in the Modern Workplace',
      summary: 'Understand the impact of D&I initiatives on company culture.',
      content: 'Diversity and inclusion are no longer optional—they are essential...',
      imageUrl: 'https://via.placeholder.com/300x150',
    }
  ];
  
  const Insights = () => {
    const [selectedArticle, setSelectedArticle] = useState(null);
  
    const handleReadMore = (id) => {
      setSelectedArticle(articles.find((article) => article.id === id));
    };
  
    const handleBack = () => {
      setSelectedArticle(null);
    };
  
    return (
      <div className="insights-conatiner">
        <h2>Insights</h2>
        {selectedArticle ? (
          <div className="article-detail">
            <h3>{selectedArticle.title}</h3>
            <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="article-detail-image" />
            <p>{selectedArticle.content}</p>
            <button className="back-button" onClick={handleBack}>
            ← Back to Articles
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
                  Read More
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  
  export default Insights;
  
