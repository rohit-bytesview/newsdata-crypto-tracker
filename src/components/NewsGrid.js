import React from 'react';
import NewsCard from './NewsCard';
import './NewsGrid.css';

const NewsGrid = ({ news }) => {
  if (news.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No news found</h3>
        <p>Try adjusting your filters or check back later for updates.</p>
      </div>
    );
  }

  return (
    <div className="news-grid">
      {news.map((article, index) => (
        <NewsCard 
          key={article.article_id || index} 
          article={article}
          index={index}
        />
      ))}
    </div>
  );
};

export default NewsGrid;
