import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import { useNavigate } from "react-router-dom";
import { useAuth } from './context/AuthContext';
import axios from 'axios';
import { auth } from './firebaseConfig';

export default function Dashboard() {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [top10Shows, setTop10Shows] = useState([]);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const apiKey = '89ca2f78';
  const [recommended, setRecommended] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(auth.currentUser);
  }, []);
    const [watching, setWatching] = useState([]);
    const userId = 1; 
    useEffect(() => {
      fetch(`http://localhost/ani_shows_watch/api/get_continue_watching.php?user_id=${userId}`)
        .then(res => res.json())
        .then(data => setWatching(data));
    }, []);
  
    const updateEpisode = (seriesId, newCount) => {
      fetch('http://localhost/ani_shows_watch/api/update_episode.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, series_id: seriesId, watched_episodes: newCount })
      })
      .then(() => {
        setWatching(prev =>
          prev.map(item =>
            item.series_id === seriesId
              ? { ...item, watched_episodes: newCount }
              : item
          )
        );
      });
    };
  useEffect(() => {
    fetch("http://localhost/ani_shows_watch/api/recommend.php")
      .then(res => res.json())
      .then(data => setRecommended(data))
      .catch(err => console.error("Failed to fetch recommendations", err));
  }, []);

  useEffect(() => {
    const fetchTop10 = async () => {
      try {
        const res = await axios.get('http://localhost/ani_shows_watch/api/top10.php');
        setTop10Shows(res.data);
      } catch (error) {
        console.error("Error fetching top 10 shows:", error);
      }
    };
    fetchTop10();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search/${encodeURIComponent(query)}`);
    }
  };

  const fetchSuggestions = async (text) => {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${text}`);
    const data = await res.json();
    setSuggestions(data.Response === 'True' ? data.Search : []);
  };

  const handleChange = (e) => {
    const text = e.target.value;
    setQuery(text);
    if (text.length >= 2) fetchSuggestions(text);
    else setSuggestions([]);
  };

  const handleSelect = (imdbID) => {
    navigate(`/search/${imdbID}`);
    setQuery('');
    setSuggestions([]);
  };

  return (
    <>
      <header className="dashboard-header">
        <div className="logo">Aniwatch</div>
        <div className="top-controls">
        <div className="dashboard">
      {user ? (
        <>
          <h1>Welcome, {user.displayName}!</h1>
          <p>Email: {user.email}</p>
          <img src={user.photoURL} alt="profile" width="100" />
        </>
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
          <div className="search-wrapper">
            <input
              type="text"
              value={query}
              onChange={handleChange}
              placeholder="Search shows..."
              className="search-bar"
            />
            {suggestions.length > 0 && (
              <ul className="suggestion-list">
                {suggestions.map(item => (
                  <li key={item.imdbID} onClick={() => handleSelect(item.imdbID)}>
                    {item.Title} ({item.Year})
                  </li>
                ))}
              </ul>
            )}
            <button onClick={handleSearch}>Search</button>
          </div>
        </div>
        <div className="user-controls">
          <button className="icon-btn" onClick={() => navigate("/chat")}>💬</button>
          <button className="icon-btn" onClick={toggleTheme}>
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
          <button className="icon-btn" onClick={() => navigate("/user_profile")}>👤</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="category-wrapper">
        <button className="filter-button" onClick={() => setOpen(!open)}>
          Filters ▼
        </button>
        {open && (
          <div className="filter-dropdown">
            <div className="filter-section">
              <label>Genre:</label>
              <select>
                <option>All</option>
                <option>Action</option>
                <option>Comedy</option>
                <option>Drama</option>
                <option>Fantasy</option>
              </select>
            </div>

            <div className="filter-section">
              <label>Language:</label>
              <select>
                <option>All</option>
                <option>English</option>
                <option>Japanese</option>
                <option>Hindi</option>
                <option>Korean</option>
              </select>
            </div>

            <div className="filter-section">
              <label>Rating:</label>
              <select>
                <option>All</option>
                <option>9+</option>
                <option>8+</option>
                <option>7+</option>
                <option>Below 7</option>
              </select>
            </div>

            <div className="filter-section">
              <label>Sort By:</label>
              <select>
                <option>Latest</option>
                <option>Oldest</option>
                <option>Rating (High to Low)</option>
                <option>Rating (Low to High)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="category-menu">
        {["All", "Watching", "Completed", "On Hold", "Dropped", "Plan to Watch"].map((cat) => (
          <button
            key={cat}
            className={`category-btn ${cat === selectedCategory ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="dashboard-container">
      <h2>Continue Watching</h2>
      <div className="watching-grid">
        {watching.map((show) => {
          const episodesLeft = show.total_episodes - show.watched_episodes;
          return (
            <div className="watch-card" key={show.series_id}>
              <h3>{show.series_name}</h3>
              <p>Watched: {show.watched_episodes} / {show.total_episodes}</p>
              <p>Episodes left: {episodesLeft}</p>
              <button
                onClick={() =>
                  updateEpisode(show.series_id, show.watched_episodes + 1)
                }
              >
                +
              </button>
            </div>
          );
        })}
      </div>
    </div>

        <div className="dashboard-container">
      <section className="recommended-section">
        <h2>Recommended to You</h2>
        <div className="recommended-list">
          {recommended.map((item, index) => (
            <div key={index} className="recommended-item">
              <img src={item.poster || 'https://via.placeholder.com/150'} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>{item.genre}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>

        <section className="section">
          <h2>Popular Now (Top 10)</h2>
          <div className="card-row">
            {top10Shows.map(show => (
              <div key={show.imdbID} className="show-card">
                <img src={show.poster} alt={show.title} className="show-image" />
                <div className="show-title">{show.title}</div>
              </div>
            ))}
          </div>
        </section>
    </>
  );
}
