/**
 * Line chart for 7-day forecast (min/max temps)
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
  Legend
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: { color: 'rgba(255,255,255,0.9)' },
    },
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

export default function ForecastChart({ forecast }) {
  const chartData = useMemo(() => {
    if (!forecast || typeof forecast !== 'object') return null;
    const dates = Object.keys(forecast).sort();
    const labels = dates.map(formatShortDate);
    const maxTemps = dates.map((d) => forecast[d]?.maxtemp).filter((v) => v != null);
    const minTemps = dates.map((d) => forecast[d]?.mintemp).filter((v) => v != null);
    if (labels.length !== maxTemps.length || labels.length !== minTemps.length) return null;
    return {
      labels,
      datasets: [
        {
          label: 'Max °C',
          data: maxTemps,
          borderColor: 'rgba(251, 146, 60, 0.9)',
          backgroundColor: 'rgba(251, 146, 60, 0.2)',
          tension: 0.3,
        },
        {
          label: 'Min °C',
          data: minTemps,
          borderColor: 'rgba(96, 165, 250, 0.9)',
          backgroundColor: 'rgba(96, 165, 250, 0.2)',
          tension: 0.3,
        },
      ],
    };
  }, [forecast]);

  if (!chartData) return null;

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
}
