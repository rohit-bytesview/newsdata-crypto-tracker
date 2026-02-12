import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { parseISO, format, subDays } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const TimelineChart = ({ news }) => {
  // Group news by date and calculate sentiment
  const groupedByDate = news.reduce((acc, item) => {
    if (!item.pubDate) return acc;
    
    try {
      const date = format(parseISO(item.pubDate), 'MMM dd');
      
      if (!acc[date]) {
        acc[date] = { positive: 0, negative: 0, neutral: 0, total: 0 };
      }
      
      acc[date][item.sentiment.type]++;
      acc[date].total++;
    } catch (e) {
      // Skip invalid dates
    }
    
    return acc;
  }, {});

  const dates = Object.keys(groupedByDate).slice(-7); // Last 7 days
  const positiveData = dates.map(date => groupedByDate[date]?.positive || 0);
  const negativeData = dates.map(date => groupedByDate[date]?.negative || 0);
  const neutralData = dates.map(date => groupedByDate[date]?.neutral || 0);

  const data = {
    labels: dates,
    datasets: [
      {
        label: 'Positive',
        data: positiveData,
        borderColor: 'rgba(72, 187, 120, 1)',
        backgroundColor: 'rgba(72, 187, 120, 0.2)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Negative',
        data: negativeData,
        borderColor: 'rgba(245, 101, 101, 1)',
        backgroundColor: 'rgba(245, 101, 101, 0.2)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Neutral',
        data: neutralData,
        borderColor: 'rgba(237, 137, 54, 1)',
        backgroundColor: 'rgba(237, 137, 54, 0.2)',
        fill: true,
        tension: 0.4
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#a0aec0',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 15,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(26, 32, 44, 0.95)',
        titleColor: '#fff',
        bodyColor: '#a0aec0',
        borderColor: '#4a5568',
        borderWidth: 1,
        padding: 12
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#a0aec0',
          font: {
            size: 11
          }
        },
        grid: {
          color: 'rgba(74, 85, 104, 0.3)'
        }
      },
      x: {
        ticks: {
          color: '#a0aec0',
          font: {
            size: 11
          }
        },
        grid: {
          color: 'rgba(74, 85, 104, 0.3)'
        }
      }
    }
  };

  return (
    <div>
      <h2>Sentiment Timeline</h2>
      <Line data={data} options={options} />
    </div>
  );
};

export default TimelineChart;
