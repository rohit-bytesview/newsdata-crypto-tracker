/**
 * Simple sentiment analysis using keyword matching
 * In production, use a proper NLP library or API
 */

const POSITIVE_KEYWORDS = [
  'surge', 'soar', 'rally', 'gain', 'rise', 'bullish', 'bull', 'growth', 'profit',
  'success', 'breakthrough', 'milestone', 'adoption', 'innovation', 'positive',
  'upgrade', 'partnership', 'launch', 'boom', 'record', 'high', 'jump', 'climb',
  'optimistic', 'recovery', 'rebound'
];

const NEGATIVE_KEYWORDS = [
  'crash', 'drop', 'fall', 'plunge', 'decline', 'bearish', 'bear', 'loss', 'losses',
  'fail', 'hack', 'scam', 'fraud', 'collapse', 'crisis', 'negative', 'risk', 'danger',
  'warning', 'concern', 'fear', 'panic', 'dump', 'sell-off', 'downturn', 'slump',
  'pessimistic', 'bankruptcy'
];

const CRYPTO_KEYWORDS = [
  'bitcoin', 'btc', 'ethereum', 'eth', 'crypto', 'blockchain', 'defi', 'nft',
  'altcoin', 'token', 'coin', 'wallet', 'mining', 'satoshi', 'hodl', 'doge',
  'cardano', 'ada', 'ripple', 'xrp', 'binance', 'bnb', 'solana', 'sol', 'polygon',
  'matic', 'polkadot', 'dot', 'avalanche', 'avax', 'chainlink', 'link'
];

/**
 * Analyze sentiment of text
 * @param {string} text - Text to analyze
 * @returns {Object} Sentiment analysis result
 */
export const analyzeSentiment = (text) => {
  if (!text) {
    return { type: 'neutral', score: 0, confidence: 0 };
  }

  const lowerText = text.toLowerCase();
  
  let positiveScore = 0;
  let negativeScore = 0;

  // Count positive keywords
  POSITIVE_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) {
      positiveScore += matches.length;
    }
  });

  // Count negative keywords
  NEGATIVE_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) {
      negativeScore += matches.length;
    }
  });

  // Calculate overall sentiment
  const totalScore = positiveScore + negativeScore;
  const sentimentScore = totalScore > 0 
    ? (positiveScore - negativeScore) / totalScore 
    : 0;

  let type = 'neutral';
  if (sentimentScore > 0.2) type = 'positive';
  else if (sentimentScore < -0.2) type = 'negative';

  return {
    type,
    score: sentimentScore,
    confidence: Math.min(totalScore / 5, 1), // Normalize confidence
    positiveCount: positiveScore,
    negativeCount: negativeScore
  };
};

/**
 * Extract cryptocurrency topics from text
 * @param {string} text - Text to analyze
 * @returns {Array} List of detected crypto topics
 */
export const extractCryptoTopics = (text) => {
  if (!text) return [];

  const lowerText = text.toLowerCase();
  const topics = [];

  CRYPTO_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    if (regex.test(lowerText)) {
      topics.push(keyword);
    }
  });

  return topics;
};

/**
 * Extract trending topics from news array
 * @param {Array} newsArray - Array of news items
 * @returns {Array} Sorted array of topics with counts
 */
export const extractTopics = (newsArray) => {
  const topicCounts = {};

  newsArray.forEach(item => {
    const text = (item.title + ' ' + (item.description || '')).toLowerCase();
    const topics = extractCryptoTopics(text);

    topics.forEach(topic => {
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
    });
  });

  // Convert to array and sort by count
  return Object.entries(topicCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 topics
};

/**
 * Calculate sentiment distribution
 * @param {Array} newsArray - Array of news items with sentiment
 * @returns {Object} Distribution of sentiments
 */
export const getSentimentDistribution = (newsArray) => {
  const distribution = {
    positive: 0,
    negative: 0,
    neutral: 0
  };

  newsArray.forEach(item => {
    if (item.sentiment) {
      distribution[item.sentiment.type]++;
    }
  });

  return distribution;
};
