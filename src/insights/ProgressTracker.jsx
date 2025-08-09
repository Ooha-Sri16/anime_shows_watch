import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import './InsightBox.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProgressTracker = ({ series }) => {
  const data = {
    labels: series.split(',').map(s => s.trim()),
    datasets: [
      {
        label: 'Episodes Watched',
        data: [5, 10, 3, 7], // Placeholder
        backgroundColor: '#36A2EB',
      },
      {
        label: 'Remaining',
        data: [10, 5, 12, 8], // Placeholder
        backgroundColor: '#FFCE56',
      },
    ],
  };

  return (
    <div className="insight-box">
      <h4>Progress Tracker</h4>
      <Bar data={data} />
    </div>
  );
};

export default ProgressTracker;
