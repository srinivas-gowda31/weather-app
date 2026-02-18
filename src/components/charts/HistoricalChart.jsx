/**
 * Line chart for historical temperature (past 7 days)
 */

import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { formatShortDate } from '../../utils/date';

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

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.6)',
      titleColor: '#fff',
      bodyColor: '#e2e8f0',
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(255,255,255,0.1)' },
      ticks: { color: 'rgba(255,255,255,0.8)', maxRotation: 45 },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.1)' },
      ticks: { color: 'rgba(255,255,255,0.8)' },
    },
  },
};

export default function HistoricalChart({ historical }) {
  const chartData = useMemo(() => {
    if (!historical || typeof historical !== 'object') return null;
    const dates = Object.keys(historical).sort();
    const labels = dates.map(formatShortDate);
    const temps = dates.map((d) => {
      const day = historical[d];
      const avg = day?.avgtemp ?? (day?.mintemp != null && day?.maxtemp != null
        ? (day.mintemp + day.maxtemp) / 2
        : null);
      return avg;
    }).filter((v) => v != null);
    if (temps.length !== labels.length) return null;
    return {
      labels,
      datasets: [
        {
          label: 'Avg temp (°C)',
          data: temps,
          borderColor: 'rgba(255,255,255,0.9)',
          backgroundColor: 'rgba(255,255,255,0.15)',
          fill: true,
          tension: 0.3,
        },
      ],
    };
  }, [historical]);

  if (!chartData) return null;

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
}
