import React from 'react';
import './Pagination.css';

const Pagination = ({ onLoadMore, loading, hasMore, currentCount, totalResults }) => {
  if (!hasMore) {
    return null;
  }

  return (
    <div className="pagination">
      <div className="pagination-info">
        <span className="results-count">
          Showing {currentCount} of {totalResults} results
        </span>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentCount / totalResults) * 100}%` }}
          />
        </div>
      </div>

      <button 
        className={`load-more-btn ${loading ? 'loading' : ''}`}
        onClick={onLoadMore}
        disabled={loading || !hasMore}
      >
        {loading ? (
          <>
            <span className="spinner-small"></span>
            Loading...
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M19 9l-7 7-7-7"/>
            </svg>
            Load More News
          </>
        )}
      </button>
    </div>
  );
};

export default Pagination;
