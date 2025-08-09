
import React, { useState } from 'react';
//import './Club.css';
//import { useNavigate } from "react-router-dom";
//import { useAuth } from './context/AuthContext';

export default function ClubCreate() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost/api/create_club.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, description, created_by: 'test_user' })
    });
    const data = await res.json();
    setStatus(data.status);
    setName('');
    setDescription('');
  }

  return (
    <div className="club-create">
      <h2>Create a Club</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Club Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        <button type="submit">Create Club</button>
        {status && <p>{status}</p>}
      </form>
    </div>
  );
}
