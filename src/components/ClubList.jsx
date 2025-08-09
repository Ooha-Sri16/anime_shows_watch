import React, { useEffect, useState } from 'react';
import './ClubList.css';

const ClubList = () => {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetch('http://localhost/api/get_clubs.php')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setClubs(data.data);
        }
      });
  }, []);

  return (
    <div className="club-list-container">
      <h2>🌐 All Clubs</h2>
      {clubs.length === 0 ? (
        <p>No clubs available.</p>
      ) : (
        <ul className="club-list">
          {clubs.map(club => (
            <li key={club.id} className="club-card">
              <h3>{club.name}</h3>
              <p>{club.description}</p>
              <p><strong>Created by:</strong> {club.created_by}</p>
              <p><em>On {new Date(club.created_at).toLocaleString()}</em></p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ClubList;
