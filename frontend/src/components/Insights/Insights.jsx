import React, { useState } from 'react';
import './Insights.css';
import Thumbnail1 from '../../assets/thumbnail1.jpg';
import Thumbnail2 from '../../assets/thumbnail2.jpg';
import Thumbnail3 from '../../assets/thumbnail3.jpg';
const articles = [
    {
      id: 1,
      title: 'The Future of HR in a Globalized World',
      summary: 'Explore the trends shaping HR in global markets.',
      content: 'In this article, we dive deep into how HR practices are evolving. Over the past decade, HR has transformed due to technology, changing workplace dynamics, and a greater focus on employee well-being. A major trend is the rise of people analytics, where companies use data to optimize talent management and performance. The shift to remote and hybrid work has also reshaped HR, requiring new strategies for communication and performance tracking. Additionally, HR is prioritizing employee experience, emphasizing mental health, work-life balance, and continuous learning. Diversity, equity, and inclusion (DEI) have become core to company culture, with HR focusing on creating diverse teams and equitable policies. In conclusion, the evolving role of HR is crucial for attracting talent, improving retention, and fostering a more inclusive, productive workplace.',
      imageUrl: Thumbnail1, // Replace with relevant image URLs
    },
    {
      id: 2,
      title: 'Remote Work and Employee Engagement',
      summary: 'Discover strategies for keeping remote teams motivated.',
      content: 'Remote work has transformed how companies operate, requiring new approaches to management, communication, and productivity. With employees spread across various locations, businesses are adopting flexible work models, allowing teams to work from anywhere while maintaining collaboration. Technology plays a key role in this shift, with tools for video conferencing, project management, and real-time communication becoming essential. Companies are also focusing on employee well-being, offering support for mental health and work-life balance in a virtual environment. To maintain engagement and performance, leaders are embracing outcome-based rather than time-based management, trusting employees to deliver results rather than tracking hours. In conclusion, remote work is reshaping company culture and operations, pushing businesses to innovate in how they manage teams and support employees.',
      imageUrl: Thumbnail2,
    },
    {
      id: 3,
      title: 'Diversity and Inclusion in the Modern Workplace',
      summary: 'Understand the impact of D&I initiatives on company culture.',
      content: 'Diversity and inclusion are no longer optional—they are essential to a thriving workplace. Companies are recognizing that diverse teams drive innovation, improve decision-making, and foster a positive company culture. HR is focusing on inclusive hiring practices, ensuring equal opportunities for all candidates, regardless of background. Training programs are also being implemented to address unconscious bias and promote respect for all employees. Additionally, creating a culture of belonging is key, where everyone feels valued and supported. Organizations that prioritize diversity and inclusion tend to see higher employee engagement, retention, and overall success. In conclusion, embracing diversity and inclusion is crucial for both employee satisfaction and business growth.',
      imageUrl: Thumbnail3,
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
            <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="article-image" />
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
  
