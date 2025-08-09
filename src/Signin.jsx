import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Signin.css';

function SignIn() {
  const navigate = useNavigate();
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const handleGoogleLogin = () => {
    navigate('/dashboard');
  };

  const handleForgot = () => {
    navigate('/register');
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
    <div className="signin-page">
      <div className="signin-box">
        <div className="logo-circle">AT</div>
        <h2>Welcome back!</h2>
        <p>Sign in to access your anime and TV series tracker</p>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="signin-btn" onClick={handleGoogleLogin}>Sign In with Google</button>

        <div className="footer-links">
          <p onClick={handleForgot} className="forgot-link">Forgot password?</p>
          <p>Don't have an account? <span onClick={() => navigate('/register')}>Sign up</span></p>
        </div>
      </div>
    </div>
  </>
  );
}

export default SignIn;
