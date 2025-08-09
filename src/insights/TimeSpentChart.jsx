import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './InsightBox.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const TimeSpentChart = ({ timePref }) => {
  const data = {
    labels: ['Morning', 'Afternoon', 'Evening', 'Night'],
    datasets: [
      {
        label: 'Watch Time Preference',
        data: [
          timePref === 'Morning' ? 1 : 0,
          timePref === 'Afternoon' ? 1 : 0,
          timePref === 'Evening' ? 1 : 0,
          timePref === 'Night' ? 1 : 0,
        ],
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="insight-box">
      <h4>Time Spent</h4>
      <Pie data={data} />
    </div>
  );
};

export default TimeSpentChart;