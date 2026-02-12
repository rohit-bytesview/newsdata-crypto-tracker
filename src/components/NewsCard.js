import React from 'react';
import './NewsCard.css';
import { formatDistanceToNow, parseISO } from 'date-fns';

const NewsCard = ({ article, index }) => {
  const { 
    title, 
    description, 
    link, 
    pubDate, 
    source_id,
    image_url,
    sentiment 
  } = article;

  const getSentimentColor = (type) => {
    switch (type) {
      case 'positive': return '#48bb78';
      case 'negative': return '#f56565';
      default: return '#ed8936';
    }
  };

  const getSentimentIcon = (type) => {
    switch (type) {
      case 'positive': return '📈';
      case 'negative': return '📉';
      default: return '➖';
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = parseISO(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return 'Recently';
    }
  };

  return (
    <article 
      className="news-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {image_url && (
        <div className="news-card-image">
          <img src={image_url} alt={title} loading="lazy" />
          <div 
            className="sentiment-badge"
            style={{ background: getSentimentColor(sentiment?.type) }}
          >
            {getSentimentIcon(sentiment?.type)} {sentiment?.type}
          </div>
        </div>
      )}

      <div className="news-card-content">
        <div className="news-card-header">
          <span className="news-source">{source_id}</span>
          <span className="news-date">{formatDate(pubDate)}</span>
        </div>

        <h3 className="news-title">
          <a href={link} target="_blank" rel="noopener noreferrer">
            {title}
          </a>
        </h3>

        {description && (
          <p className="news-description">
            {description.substring(0, 150)}
            {description.length > 150 ? '...' : ''}
          </p>
        )}

        <div className="news-card-footer">
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="read-more-btn"
          >
            Read Full Article →
          </a>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
