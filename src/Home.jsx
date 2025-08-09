import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm, faMoon ,faChartLine} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

export default function Home() {
  const navigate = useNavigate();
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

    <section className="hero">
        <div className="overlay">
          <h1>Your Gateway to <span>Anime and TV Show Paradise</span></h1>
          <p>
            Explore Boundless Creativity<br />
            Track, Share, and Discover Anime & TV Series
          </p>
        </div>
        <div className="buttons">
          <button className="btn-secondary" onClick={() => navigate("/register")}>Get started</button>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Feature List</h2>
        <div className="feature-list">
          <div className="feature">
            <h3>Smart Categories</h3>
            <ul>
              <li>Watching Now</li>
              <li>Completed</li>
              <li>On Hold</li>
              <li>Dropped</li>
              <li>Plan to Hold</li>
            </ul>
          </div>
          <div className="feature">
            <h3>Community</h3>
            <ul>
              <li>Custom Clubs</li>
              <li>Discussion Boards</li>
              <li>Polls and Ratings</li>
              <li>Watchlist Sharing</li>
            </ul>
          </div>
          <div className="feature">
            <FontAwesomeIcon icon={faChartLine} style={{ color: "#7d1c96", fontSize: "30px" }} />
            <h3>Smart Analytics</h3>
            <ul>
              <li>Watch History</li>
              <li>Time Tracking</li>
              <li>Progress Insights</li>
              <li>Graph Analysis</li>
            </ul>
          </div>
        </div>
      </section>
 
    </>
  );
}