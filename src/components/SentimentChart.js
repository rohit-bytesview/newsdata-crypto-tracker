import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const SentimentChart = ({ news }) => {
  const positiveCount = news.filter(n => n.sentiment?.type === 'positive').length;
  const negativeCount = news.filter(n => n.sentiment?.type === 'negative').length;
  const neutralCount = news.filter(n => n.sentiment?.type === 'neutral').length;

  const data = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        label: 'Sentiment Distribution',
        data: [positiveCount, negativeCount, neutralCount],
        backgroundColor: [
          'rgba(72, 187, 120, 0.8)',
          'rgba(245, 101, 101, 0.8)',
          'rgba(237, 137, 54, 0.8)',
        ],
        borderColor: [
          'rgba(72, 187, 120, 1)',
          'rgba(245, 101, 101, 1)',
          'rgba(237, 137, 54, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#a0aec0',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: 'rgba(26, 32, 44, 0.95)',
        titleColor: '#fff',
        bodyColor: '#a0aec0',
        borderColor: '#4a5568',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <div>
      <h2>Sentiment Analysis</h2>
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default SentimentChart;
