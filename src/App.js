import React, { useState, useEffect } from 'react';
import './App.css';
import NewsGrid from './components/NewsGrid';
import SentimentChart from './components/SentimentChart';
import TrendingTopics from './components/TrendingTopics';
import TimelineChart from './components/TimelineChart';
import Header from './components/Header';
import Filters from './components/Filters';
import StatsCards from './components/StatsCards';
import Pagination from './components/Pagination';
import { fetchCryptoNews } from './services/api';
import { analyzeSentiment, extractTopics } from './utils/sentiment';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState({
    query: '',
    coins: [], // Array of selected coin keys
    sentiment: 'all',
    country: '' // Country code, '' = all countries
  });
  const [stats, setStats] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0
  });
  const [lastUpdate, setLastUpdate] = useState(null);
  const [pagination, setPagination] = useState({
    nextPage: null,
    totalResults: 0,
    currentPage: 1
  });
  const [allNews, setAllNews] = useState([]); // Store all fetched news

  // Fetch news data
  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async (showLoading = true, pageToken = null, append = false, activeFilter = filter) => {
    try {
      if (showLoading) setLoading(true);
      setError(null);

      const params = {
        page: pageToken,
        coins: activeFilter.coins.length > 0 ? activeFilter.coins : undefined,
        q: activeFilter.query || undefined,
        country: activeFilter.country || undefined
      };

      const data = await fetchCryptoNews(params);
      
      // Analyze sentiment for each news item
      const newsWithSentiment = data.results.map(item => ({
        ...item,
        sentiment: item.sentiment_stats 
          ? { 
              type: item.sentiment === 'positive' ? 'positive' : 
                    item.sentiment === 'negative' ? 'negative' : 'neutral',
              score: item.sentiment_stats.positive - item.sentiment_stats.negative,
              confidence: Math.max(
                item.sentiment_stats.positive,
                item.sentiment_stats.negative,
                item.sentiment_stats.neutral
              ) / 100
            }
          : analyzeSentiment(item.title + ' ' + (item.description || ''))
      }));

      if (append) {
        const combined = [...allNews, ...newsWithSentiment];
        setAllNews(combined);
        setNews(combined);
        calculateStats(combined);
      } else {
        setAllNews(newsWithSentiment);
        setNews(newsWithSentiment);
        calculateStats(newsWithSentiment);
      }

      setPagination({
        nextPage: data.nextPage || null,
        totalResults: data.totalResults || 0,
        currentPage: pageToken ? pagination.currentPage + 1 : 1
      });

      setLastUpdate(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Error loading news:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (newsData) => {
    const stats = {
      total: newsData.length,
      positive: newsData.filter(n => n.sentiment.type === 'positive').length,
      negative: newsData.filter(n => n.sentiment.type === 'negative').length,
      neutral: newsData.filter(n => n.sentiment.type === 'neutral').length
    };
    setStats(stats);
  };

  // Filter news based on current filters
  const filteredNews = allNews.filter(item => {
    const matchesQuery = !filter.query || 
      item.title.toLowerCase().includes(filter.query.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(filter.query.toLowerCase()));
    
    const matchesSentiment = filter.sentiment === 'all' || 
      item.sentiment.type === filter.sentiment;

    return matchesQuery && matchesSentiment;
  });

  const handleRefresh = () => {
    setPagination({ nextPage: null, totalResults: 0, currentPage: 1 });
    setAllNews([]);
    loadNews();
  };

  const handleLoadMore = () => {
    if (pagination.nextPage && !loading) {
      loadNews(true, pagination.nextPage, true);
    }
  };

  const handleApplyFilters = (newFilter) => {
    setFilter(newFilter);
    setPagination({ nextPage: null, totalResults: 0, currentPage: 1 });
    setAllNews([]);
    loadNews(true, null, false, newFilter);
  };

  return (
    <div className="App">
      <Header onRefresh={handleRefresh} lastUpdate={lastUpdate} loading={loading} />
      
      <main className="container">
        {error && (
          <div className="error-banner">
            <span>⚠️ Error: {error}</span>
            <button onClick={handleRefresh}>Retry</button>
          </div>
        )}

        <StatsCards stats={stats} totalResults={pagination.totalResults} />

        <div className="charts-section">
          <div className="chart-container">
            <SentimentChart news={allNews} />
          </div>
          <div className="chart-container">
            <TimelineChart news={allNews} />
          </div>
        </div>

        <TrendingTopics news={allNews} />

        <Filters 
          filter={filter} 
          setFilter={setFilter}
          onApplyFilters={handleApplyFilters}
        />

        {loading && allNews.length === 0 ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading crypto news...</p>
          </div>
        ) : (
          <>
            <NewsGrid news={filteredNews} />
            
            {pagination.nextPage && filteredNews.length > 0 && (
              <Pagination 
                onLoadMore={handleLoadMore}
                loading={loading}
                hasMore={!!pagination.nextPage}
                currentCount={allNews.length}
                totalResults={pagination.totalResults}
              />
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          Powered by <a href="https://newsdata.io" target="_blank" rel="noopener noreferrer">NewsData.io</a> | 
          Crypto News Tracker
        </p>
      </footer>
    </div>
  );
}

export default App;
