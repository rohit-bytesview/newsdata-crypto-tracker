import React from 'react';
import './StatsCards.css';

const StatsCards = ({ stats, totalResults }) => {
  const positivePercentage = stats.total > 0 ? ((stats.positive / stats.total) * 100).toFixed(1) : 0;
  const negativePercentage = stats.total > 0 ? ((stats.negative / stats.total) * 100).toFixed(1) : 0;
  const neutralPercentage = stats.total > 0 ? ((stats.neutral / stats.total) * 100).toFixed(1) : 0;

  return (
    <div className="stats-cards">
      <div className="stat-card total">
        <div className="stat-icon">📰</div>
        <div className="stat-content">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Loaded News</div>
          {totalResults > 0 && totalResults > stats.total && (
            <div className="stat-meta">of {totalResults} total</div>
          )}
        </div>
      </div>

      <div className="stat-card positive">
        <div className="stat-icon">📈</div>
        <div className="stat-content">
          <div className="stat-value">{stats.positive}</div>
          <div className="stat-label">Positive News</div>
          <div className="stat-percentage">{positivePercentage}%</div>
        </div>
      </div>

      <div className="stat-card negative">
        <div className="stat-icon">📉</div>
        <div className="stat-content">
          <div className="stat-value">{stats.negative}</div>
          <div className="stat-label">Negative News</div>
          <div className="stat-percentage">{negativePercentage}%</div>
        </div>
      </div>

      <div className="stat-card neutral">
        <div className="stat-icon">➖</div>
        <div className="stat-content">
          <div className="stat-value">{stats.neutral}</div>
          <div className="stat-label">Neutral News</div>
          <div className="stat-percentage">{neutralPercentage}%</div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
