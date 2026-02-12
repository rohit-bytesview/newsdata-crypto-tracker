import React from 'react';
import './TrendingTopics.css';
import { extractTopics } from '../utils/sentiment';

const TrendingTopics = ({ news }) => {
  const topics = extractTopics(news);

  if (topics.length === 0) {
    return null;
  }

  return (
    <div className="trending-topics">
      <h2>🔥 Trending Crypto Topics</h2>
      <div className="topics-container">
        {topics.map((topic, index) => (
          <div 
            key={topic.topic} 
            className="topic-tag"
            style={{
              animationDelay: `${index * 0.05}s`
            }}
          >
            <span className="topic-name">{topic.topic}</span>
            <span className="topic-count">{topic.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTopics;
