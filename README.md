# 📈 Crypto News Tracker

A modern, real-time cryptocurrency news aggregator with sentiment analysis built with React.js, Chart.js, and NewsData.io API. This project demonstrates how to build a production-grade news tracking application with data visualization and sentiment analysis.

![Crypto News Tracker](./screenshots/dashboard.png)

## ✨ Features

- **Real-time Crypto News**: Fetch latest cryptocurrency news from NewsData.io
- **Sentiment Analysis**: Automatic sentiment detection (Positive, Negative, Neutral)
- **Interactive Charts**: Beautiful visualizations using Chart.js
  - Sentiment distribution doughnut chart
  - Sentiment timeline chart
- **Trending Topics**: Track popular cryptocurrencies being discussed
- **Advanced Filtering**: Filter by search query, cryptocurrency, and sentiment
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Auto-refresh**: News updates every 5 minutes automatically
- **Modern UI**: Dark theme with smooth animations

## 🚀 Demo

[Live Demo](#) (Coming soon)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- NewsData.io API key ([Get one here](https://newsdata.io/register))

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/newdata-io/newsdata-crypto-tracker.git
cd newsdata-crypto-tracker
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your NewsData.io API key:

```env
REACT_APP_NEWSDATA_API_KEY=your_api_key_here
REACT_APP_NEWSDATA_BASE_URL=https://newsdata.io/api/1
REACT_APP_REFRESH_INTERVAL=300000
```

### 4. Start the development server

```bash
npm start
# or
yarn start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
newsdata-crypto-tracker/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js              # Header with refresh button
│   │   ├── Header.css
│   │   ├── StatsCards.js          # Sentiment statistics cards
│   │   ├── StatsCards.css
│   │   ├── SentimentChart.js      # Doughnut chart for sentiment
│   │   ├── TimelineChart.js       # Line chart for timeline
│   │   ├── TrendingTopics.js      # Trending crypto topics
│   │   ├── TrendingTopics.css
│   │   ├── Filters.js             # News filtering component
│   │   ├── Filters.css
│   │   ├── NewsGrid.js            # Grid layout for news
│   │   ├── NewsGrid.css
│   │   ├── NewsCard.js            # Individual news card
│   │   └── NewsCard.css
│   ├── services/
│   │   └── api.js                 # NewsData.io API integration
│   ├── utils/
│   │   └── sentiment.js           # Sentiment analysis logic
│   ├── App.js                     # Main application component
│   ├── App.css
│   ├── index.js                   # Application entry point
│   └── index.css
├── .env.example                   # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🎯 Key Components

### 1. API Integration (`src/services/api.js`)

Handles all communication with NewsData.io API:

```javascript
import { fetchCryptoNews } from './services/api';

const data = await fetchCryptoNews();
```

### 2. Sentiment Analysis (`src/utils/sentiment.js`)

Analyzes news sentiment using keyword matching:

```javascript
import { analyzeSentiment } from './utils/sentiment';

const sentiment = analyzeSentiment(newsText);
// Returns: { type: 'positive', score: 0.8, confidence: 0.9 }
```

### 3. Charts (`SentimentChart.js`, `TimelineChart.js`)

Visualizations powered by Chart.js:
- Doughnut chart for sentiment distribution
- Line chart for sentiment over time

### 4. News Display (`NewsCard.js`)

Beautiful news cards with:
- Article image
- Sentiment badge
- Source and timestamp
- Read more link

## 🎨 Features in Detail

### Sentiment Analysis

The app uses keyword-based sentiment analysis to categorize news as:
- **Positive** (📈): "surge", "rally", "gain", "bullish"
- **Negative** (📉): "crash", "drop", "bearish", "loss"
- **Neutral** (➖): Everything else

### Trending Topics

Automatically extracts and displays the most mentioned cryptocurrencies:
- Bitcoin, Ethereum, BNB, Cardano, Solana, etc.
- Shows mention count for each topic

### Auto-refresh

News automatically refreshes every 5 minutes (configurable in `.env`)

## 📊 API Usage

### NewsData.io Crypto Endpoint

```
GET https://newsdata.io/api/1/crypto?apikey=YOUR_KEY
```

**Response Structure:**
```json
{
  "status": "success",
  "totalResults": 100,
  "results": [
    {
      "article_id": "abc123",
      "title": "Bitcoin surges to new high",
      "description": "Bitcoin price reaches...",
      "link": "https://...",
      "pubDate": "2024-02-03 10:30:00",
      "source_id": "cryptonews",
      "image_url": "https://..."
    }
  ]
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_NEWSDATA_API_KEY` | Your NewsData.io API key | Required |
| `REACT_APP_NEWSDATA_BASE_URL` | API base URL | `https://newsdata.io/api/1` |
| `REACT_APP_REFRESH_INTERVAL` | Auto-refresh interval (ms) | `300000` (5 min) |

## 🧪 Testing

```bash
npm test
# or
yarn test
```

## 🏗️ Building for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1920px and above)
- Laptop (1366px - 1920px)
- Tablet (768px - 1366px)
- Mobile (320px - 768px)

## 🎓 Learning Outcomes

This project teaches:

1. **React Hooks**: useState, useEffect for state management
2. **API Integration**: Fetching and handling external data
3. **Chart.js**: Creating interactive data visualizations
4. **Sentiment Analysis**: Text processing and keyword matching
5. **Responsive Design**: CSS Grid, Flexbox, media queries
6. **Error Handling**: Graceful error management and user feedback
7. **Performance**: Lazy loading, memoization, optimized rendering
8. **Modern JavaScript**: ES6+, async/await, destructuring

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Common Issues & Solutions

### Issue: API Key Error
**Solution**: Make sure you've created a `.env` file and added your API key

### Issue: CORS Error
**Solution**: Use the NewsData.io API key, not a different domain

### Issue: No News Displayed
**Solution**: Check browser console for errors and verify API key is valid

### Issue: Charts Not Rendering
**Solution**: Ensure Chart.js dependencies are installed: `npm install chart.js react-chartjs-2`

## 🔗 Links

- [NewsData.io API Docs](https://newsdata.io/documentation)
- [React Documentation](https://react.dev/)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [Live Demo](#)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Acknowledgments

- [NewsData.io](https://newsdata.io) for providing the crypto news API
- [Chart.js](https://www.chartjs.org/) for amazing charting library
- [React](https://react.dev/) for the powerful UI framework




---


⭐ Star this repo if you find it helpful!
