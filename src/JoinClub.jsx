import React, { useState, useEffect } from 'react';
//import { useNavigate } from "react-router-dom";
//import { useAuth } from './context/AuthContext';

const JoinClub = () => {
  const [clubs, setClubs] = useState([]);
  const [joinedClubs, setJoinedClubs] = useState([]);

  useEffect(() => {
    fetch("http://localhost/api/get_clubs.php")
      .then(res => res.json())
      .then(data => setClubs(data));
  }, []);

  const joinClub = (clubId) => {
    fetch("http://localhost/api/join_club.php", {
      method: "POST",
      body: JSON.stringify({ club_id: clubId, user_id: localStorage.getItem("uid") }),
    })
      .then(res => res.json())
      .then(() => setJoinedClubs([...joinedClubs, clubId]));
  };

  return (
    <div className="join-club">
      <h2>Join a Club</h2>
      {clubs.map(club => (
        <div key={club.id}>
          <strong>{club.name}</strong>
          {!joinedClubs.includes(club.id) && (
            <button onClick={() => joinClub(club.id)}>Join</button>
          )}
          {joinedClubs.includes(club.id) && <span>✔ Joined</span>}
        </div>
      ))}
    </div>
  );
};

export default JoinClub;
