import React, { useState } from "react";
import "./Regester.css";
import { useNavigate } from "react-router-dom";
import { auth, provider } from "./firebase";
import { signInWithPopup, createUserWithEmailAndPassword } from "firebase/auth";
const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleEmailRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/profile"); 
    } catch (error) {
      console.error("Registration error:", error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/profile"); 
    } catch (error) {
      console.error("Google Sign-In error:", error.message);
    }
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

      <div className="register-wrapper">
        <div className="register-card">
          <h2>Create Account</h2>
          <p>Sign up using your email or Google</p>

          <form onSubmit={handleEmailRegister}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Enter password (max 8 chars)"
              maxLength="8"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Register</button>
          </form>

          <div className="divider">OR</div>

          <button type="button" className="google-btn" onClick={handleGoogleSignIn}>
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google icon"
              width="20"
              style={{ marginRight: "8px" }}
            />
            Sign Up with Google
          </button>
        </div>
      </div>
    </>
  );
}
