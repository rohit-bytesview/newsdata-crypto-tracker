import React from 'react';
import './Header.css';
import { formatDistanceToNow } from 'date-fns';

const Header = ({ onRefresh, lastUpdate, loading }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">₿</span>
            <h1>Crypto News Tracker</h1>
          </div>
          <p className="tagline">Real-time cryptocurrency news with sentiment analysis</p>
        </div>
        
        <div className="header-right">
          {lastUpdate && (
            <div className="last-update">
              <span className="update-label">Last updated:</span>
              <span className="update-time">
                {formatDistanceToNow(lastUpdate, { addSuffix: true })}
              </span>
            </div>
          )}
          
          <button 
            className={`refresh-btn ${loading ? 'loading' : ''}`}
            onClick={onRefresh}
            disabled={loading}
          >
            <svg 
              className="refresh-icon" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor"
            >
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
            </svg>
            Refresh
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
