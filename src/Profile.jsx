import React, { useEffect, useState } from 'react';
import { auth } from './firebase';
import axios from 'axios';
import "./Profile.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm, faMoon } from '@fortawesome/free-solid-svg-icons';
import TimeSpentChart from './insights/TimeSpentChart';
import ProgressTracker from './insights/ProgressTracker';
import WatchHistoryGraph from './insights/WatchHistoryGraph';


const Profile = () => {
  const [profile, setProfile] = useState({});
  const [preferences, setPreferences] = useState({});
  const [loading, setLoading] = useState(true);
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const fetchData = async () => {
      try {
        const prof = await axios.get(`http://localhost:5000/api/user-profile/${uid}`);
        const prefs = await axios.get(`http://localhost:5000/api/user-preferences/${uid}`);
        setProfile(prof.data);
        setPreferences(prefs.data);
        setLoading(false);
      } catch (err) {
        console.error("Data fetch error:", err);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading profile...</div>;

  return (
    <>
    <header>
            <div> Aniwatch</div>
            <nav>
            <button className="icon-btn" onClick={toggleTheme}>
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
            </nav>
          </header>
      <div className="profile-container">
      <div className="profile-top">
        <div className="profile-left">
          <img src="/default_profile.jpg" alt="Profile" className="profile-pic" />
          <h2>{profile.username}</h2>
          <p>{profile.description}</p>
        </div>

        <div className="profile-right">
          <h3>Recommended Shows</h3>
          <p>Genres: {preferences.genres}</p>
          <p>Styles: {preferences.styles}</p>
          <p>Series: {preferences.favorite_series}</p>
          <p>Pref Time: {preferences.time_pref}</p>
          <p>Rating: {preferences.rating_pref}</p>
          <p>Language: {preferences.language_pref}</p>
        </div>
      </div>

      <div className="insights-section">
        <WatchHistoryGraph data={preferences.favorite_series} />
        <TimeSpentChart timePref={preferences.time_pref} />
        <ProgressTracker series={preferences.favorite_series} />
      </div>

      <div className="chat-intro">
        <h3>Join the Community Chat!</h3>
        <p>Discuss your favorite shows with others, join clubs, vote on episodes & more.</p>
        <button onClick={() => window.location.href = '/chat'}>Go to Chat Room</button>
      </div>
    </div>
  </>
  );
};

export default Profile;