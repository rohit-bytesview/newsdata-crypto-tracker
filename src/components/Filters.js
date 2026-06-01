import React, { useState } from 'react';
import './Filters.css';
import { CRYPTO_COINS, COUNTRIES } from '../services/api';

const Filters = ({ filter, setFilter, onApplyFilters }) => {
  const [localFilter, setLocalFilter] = useState(filter);
  const [searchCoin, setSearchCoin] = useState('');

  // Convert CRYPTO_COINS object to array and sort
  const coinOptions = Object.entries(CRYPTO_COINS)
    .map(([key, value]) => ({ key, value }))
    .sort((a, b) => a.value.localeCompare(b.value));

  // Popular coins to show by default
  const popularCoins = ['btc', 'eth', 'bnb', 'sol', 'ada', 'xrp', 'doge', 'dot', 'matic', 'link'];

  // Country options sorted by display name
  const countryOptions = Object.entries(COUNTRIES)
    .map(([key, value]) => ({ key, value }))
    .sort((a, b) => a.value.localeCompare(b.value));

  const filteredCoinOptions = searchCoin
    ? coinOptions.filter(coin =>
        coin.value.toLowerCase().includes(searchCoin.toLowerCase()) ||
        coin.key.toLowerCase().includes(searchCoin.toLowerCase())
      )
    : coinOptions.filter(coin => popularCoins.includes(coin.key));

  const handleQueryChange = (e) => {
    setLocalFilter({ ...localFilter, query: e.target.value });
  };

  const handleSentimentChange = (e) => {
    setLocalFilter({ ...localFilter, sentiment: e.target.value });
  };

  const handleCountryChange = (e) => {
    setLocalFilter({ ...localFilter, country: e.target.value });
  };

  const handleCoinToggle = (coinKey) => {
    const currentCoins = localFilter.coins || [];
    let newCoins;

    if (currentCoins.includes(coinKey)) {
      // Remove coin
      newCoins = currentCoins.filter(c => c !== coinKey);
    } else {
      // Add coin (max 5)
      if (currentCoins.length >= 5) {
        alert('Maximum 5 coins can be selected at a time');
        return;
      }
      newCoins = [...currentCoins, coinKey];
    }

    setLocalFilter({ ...localFilter, coins: newCoins });
  };

  const handleClearCoins = () => {
    setLocalFilter({ ...localFilter, coins: [] });
  };

  const handleApply = () => {
    setFilter(localFilter);
    if (onApplyFilters) {
      onApplyFilters(localFilter);
    }
  };

  const clearAllFilters = () => {
    const emptyFilter = { query: '', coins: [], sentiment: 'all', country: '' };
    setLocalFilter(emptyFilter);
    setFilter(emptyFilter);
    setSearchCoin('');
    if (onApplyFilters) {
      onApplyFilters(emptyFilter);
    }
  };

  const hasActiveFilters = localFilter.query || localFilter.coins?.length > 0 || localFilter.sentiment !== 'all' || localFilter.country;
  const selectedCoins = localFilter.coins || [];

  return (
    <div className="filters">
      <div className="filters-header">
        <h3>🔍 Filter News</h3>
        <div className="filter-actions">
          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={clearAllFilters}>
              Clear All
            </button>
          )}
          <button className="apply-filters-btn" onClick={handleApply}>
            Apply Filters
          </button>
        </div>
      </div>

      <div className="filters-grid">
        {/* Search Query */}
        <div className="filter-group full-width">
          <label htmlFor="search">Search News</label>
          <input
            id="search"
            type="text"
            placeholder="Search by keywords..."
            value={localFilter.query}
            onChange={handleQueryChange}
            className="filter-input"
          />
        </div>

        {/* Sentiment Filter */}
        <div className="filter-group">
          <label htmlFor="sentiment">Sentiment</label>
          <select
            id="sentiment"
            value={localFilter.sentiment}
            onChange={handleSentimentChange}
            className="filter-select"
          >
            <option value="all">All Sentiments</option>
            <option value="positive">📈 Positive</option>
            <option value="neutral">➖ Neutral</option>
            <option value="negative">📉 Negative</option>
          </select>
        </div>

        {/* Country Filter */}
        <div className="filter-group">
          <label htmlFor="country">🌍 Country</label>
          <select
            id="country"
            value={localFilter.country || ''}
            onChange={handleCountryChange}
            className="filter-select"
          >
            <option value="">All Countries</option>
            {countryOptions.map(({ key, value }) => (
              <option key={key} value={key}>{value}</option>
            ))}
          </select>
        </div>

        {/* Multi-Coin Selector */}
        <div className="filter-group coins-filter full-width">
          <div className="coins-header">
            <label>Select Cryptocurrencies (Max 5)</label>
            {selectedCoins.length > 0 && (
              <button className="clear-coins-btn" onClick={handleClearCoins}>
                Clear Selection ({selectedCoins.length})
              </button>
            )}
          </div>

          {/* Selected Coins */}
          {selectedCoins.length > 0 && (
            <div className="selected-coins">
              {selectedCoins.map(coinKey => (
                <div key={coinKey} className="selected-coin-tag">
                  <span>{CRYPTO_COINS[coinKey]}</span>
                  <button onClick={() => handleCoinToggle(coinKey)}>×</button>
                </div>
              ))}
            </div>
          )}

          {/* Coin Search */}
          <input
            type="text"
            placeholder="Search coins... (e.g., Bitcoin, ETH)"
            value={searchCoin}
            onChange={(e) => setSearchCoin(e.target.value)}
            className="filter-input coin-search"
          />

          {/* Coin Options */}
          <div className="coin-options">
            {filteredCoinOptions.slice(0, 20).map(({ key, value }) => (
              <label key={key} className="coin-option">
                <input
                  type="checkbox"
                  checked={selectedCoins.includes(key)}
                  onChange={() => handleCoinToggle(key)}
                  disabled={selectedCoins.length >= 5 && !selectedCoins.includes(key)}
                />
                <span className="coin-name">{value}</span>
                <span className="coin-key">{key.toUpperCase()}</span>
              </label>
            ))}
          </div>

          {searchCoin && filteredCoinOptions.length === 0 && (
            <p className="no-results">No coins found</p>
          )}

          {!searchCoin && (
            <p className="hint-text">
              💡 Showing popular coins. Use search to find specific cryptocurrencies.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filters;
