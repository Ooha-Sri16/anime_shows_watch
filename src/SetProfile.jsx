import { useState ,useEffect } from "react";
import "./Set_Profile.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm, faMoon } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { auth } from './firebase';
import { onAuthStateChanged } from "firebase/auth";

function SetProfile() {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [uid, setUid] = useState(null); 
  const navigate = useNavigate();
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      }
    });
    return () => unsubscribe(); 
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
  
    if (!uid) {
      alert("User not authenticated yet!");
      return;
    }
  
    try {
      await axios.post('http://localhost:5000/api/set-profile', {
        uid,
        username,
        description: bio,
      });
  
      console.log("Profile saved successfully");
      navigate("/preference"); // Move only after success
    } catch (err) {
      console.error("❌ Error saving profile:", err);
      alert("Failed to save profile. Try again.");
    }
  };
  
  return (
    <>
             <header>
                <div className="logo"><FontAwesomeIcon icon={faFilm} /> Aniwatch</div>
                <nav>
                              <button><FontAwesomeIcon icon={faMoon} size="xl" /></button>
                </nav>
            </header>
    <div className="register-container">
      <form onSubmit={handleRegister} className="register-box">
        <h2>Create Your Profile</h2>
        <input
          type="text"
          placeholder="Choose a unique username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <textarea
          placeholder="Tell us about yourself..."
          maxLength="200"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <button type="submit" onClick={() => navigate("/preference")}>Continue to Preferences</button>
      </form>
    </div>
    </>
  );

}


export default SetProfile;