import React, { useState,useEffect } from 'react';
import "./Preference.css";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { auth } from './firebase';

const genres = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery',
    'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Thriller',
    'Psychological', 'Mecha', 'Supernatural'
  ];
  
  const artisticStyles = ['2D Animation', '3D Animation', 'Pixel Art', 'Realistic', 'Minimalist', 'Vintage'];
  
  const TMDB_API_KEY = '49c16f508b0c603063bfbbc091f45c04'; 
  
  export default function Preference() {
    const navigate = useNavigate();
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedStyles, setSelectedStyles] = useState([]);
    const [favoriteSeries, setFavoriteSeries] = useState([]);
    const [seriesInput, setSeriesInput] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [preferredTime, setPreferredTime] = useState('Anytime');
    const [ratings, setRatings] = useState([]);
    const [language, setLanguage] = useState('English');
    const [subtitles, setSubtitles] = useState(true);
    const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

    const toggleSelect = (item, list, setList) => {
      setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
    };
  
    const addSeries = (seriesName) => {
      if (!favoriteSeries.includes(seriesName)) {
        setFavoriteSeries([...favoriteSeries, seriesName]);
      }
      setSeriesInput('');
      setSearchResults([]);
    };
  
    useEffect(() => {
      const fetchResults = async () => {
        if (seriesInput.length < 2) {
          setSearchResults([]);
          return;
        }
  
        try {
          const res = await axios.get(`https://api.themoviedb.org/3/search/tv`, {
            params: {
              api_key: TMDB_API_KEY,
              query: seriesInput
            }
          });
          setSearchResults(res.data.results);
        } catch (error) {
          console.error('Error fetching data from TMDB:', error);
        }
      };

      const timeout = setTimeout(fetchResults, 400);
      return () => clearTimeout(timeout);
    }, [seriesInput]);
    const savePreferences = async () => {
      const uid = auth.currentUser.uid;
      await axios.post('http://localhost:5000/api/save-preferences', {
        uid,
        genres: selectedGenres.join(','),
        styles: selectedStyles.join(','),
        favorite_series: favoriteSeries.join(','),
        time_pref: preferredTime,
        rating_pref: ratings.join(','),
        language_pref: language,
        subtitles: subtitles
      });
    };
    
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
      <div className="personalize-container">
        <h2 className="title">Personalize Your Experience</h2>
        <p className="subtitle">Let us know what you like to get the best recommendations</p>
  
        <div className="section">
          <h3>Favorite Genres</h3>
          <div className="option-grid">
            {genres.map(genre => (
              <button
                key={genre}
                className={selectedGenres.includes(genre) ? 'selected-option' : 'option'}
                onClick={() => toggleSelect(genre, selectedGenres, setSelectedGenres)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
  
        <div className="section">
          <h3>Artistic Styles</h3>
          <div className="option-grid">
            {artisticStyles.map(style => (
              <button
                key={style}
                className={selectedStyles.includes(style) ? 'selected-option' : 'option'}
                onClick={() => toggleSelect(style, selectedStyles, setSelectedStyles)}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
  
        <div className="section">
          <h3>Favorite Series</h3>
          <input
            type="text"
            value={seriesInput}
            onChange={e => setSeriesInput(e.target.value)}
            placeholder="Search for a series..."
            className="series-input"
          />
          {searchResults.length > 0 && (
            <ul className="search-results">
              {searchResults.map((series) => (
                <li
                  key={series.id}
                  onClick={() => addSeries(series.name)}
                >
                  {series.name}
                </li>
              ))}
            </ul>
          )}
          <ul className="favorite-list">
            {favoriteSeries.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
  
        <div className="section">
          <h3>Watching Preferences</h3>
          <div className="time-options">
            {['Morning', 'Afternoon', 'Evening', 'Night', 'Anytime'].map(time => (
              <button
                key={time}
                className={preferredTime === time ? 'selected-option' : 'option'}
                onClick={() => setPreferredTime(time)}
              >
                {time}
              </button>
            ))}
          </div>
  
          <div className="rating-options">
            {['G', 'PG', 'PG-13', 'R', 'NC-17'].map(rate => (
              <label key={rate}>
                <input
                  type="checkbox"
                  checked={ratings.includes(rate)}
                  onChange={() => toggleSelect(rate, ratings, setRatings)}
                />
                {rate}
              </label>
            ))}
          </div>
  
          <div className="dropdown-group">
            <label>Preferred Language:</label>
            <select value={language} onChange={e => setLanguage(e.target.value)}>
              <option>English</option>
              <option>Japanese</option>
              <option>Korean</option>
              <option>Hindi</option>
            </select>
          </div>
  
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={subtitles}
                onChange={() => setSubtitles(!subtitles)}
              />
              I prefer watching with subtitles
            </label>
          </div>
        </div>
  
        <button
  className="submit-btn"
  onClick={async () => { await savePreferences(); navigate("/dashboard");}}>Finish Setup</button>

      </div>
    </>
    );
  }