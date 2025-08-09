
import "./Search_results.css";
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function SearchResults() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [streamingLink, setStreamingLink] = useState(null);
  const omdbApiKey = '89ca2f78';
  const tmdbApiKey = '49c16f508b0c603063bfbbc091f45c04'; 
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  
  useEffect(() => {
    const fetchDetails = async () => {
      const omdbRes = await fetch(`https://www.omdbapi.com/?apikey=${omdbApiKey}&i=${id}`);
      const omdbData = await omdbRes.json();
      setShow(omdbData);

      if (omdbData?.Title) {
        const searchRes = await axios.get(
          `https://api.themoviedb.org/3/search/tv?api_key=${tmdbApiKey}&query=${encodeURIComponent(omdbData.Title)}`
        );

        const tmdbId = searchRes.data.results[0]?.id;

        if (tmdbId) {
          const providerRes = await axios.get(
            `https://api.themoviedb.org/3/tv/${tmdbId}/watch/providers?api_key=${tmdbApiKey}`
          );

          const link = providerRes.data.results?.IN?.link; 
          if (link) setStreamingLink(link);
        }
      }
    };

    fetchDetails();
  }, [id]);

  if (!show) return <p>Loading...</p>;

  return (
    <div className="show-details">
      <h1>{show.Title}</h1>
      <img src={show.Poster} alt={show.Title} />
      <p><strong>Genre:</strong> {show.Genre}</p>
      <p><strong>Plot:</strong> {show.Plot}</p>
      <p><strong>Rating:</strong> {show.imdbRating}</p>
      {streamingLink && (
        <p>
          <strong>Watch on:</strong>{' '}
          <a href={streamingLink} target="_blank" rel="noopener noreferrer">
            Official Streaming Platform
          </a>
        </p>
      )}
    </div>
  );
}

