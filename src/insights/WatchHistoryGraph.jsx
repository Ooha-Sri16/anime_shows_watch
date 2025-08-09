import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import './InsightBox.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const WatchHistoryGraph = ({ data }) => {
  const graphData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Hours Watched',
        data: [2, 3, 1, 4, 2, 5, 3], // Placeholder
        fill: false,
        backgroundColor: '#4BC0C0',
        borderColor: '#4BC0C0',
      },
    ],
  };

  return (
    <div className="insight-box">
      <h4>Watch History</h4>
      <Line data={graphData} />
    </div>
  );
};

export default WatchHistoryGraph;