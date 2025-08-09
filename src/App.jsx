
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Home.jsx';
import SetProfile from './SetProfile.jsx';
import Register from './Register.jsx';
import Preference from './Preference.jsx';
import Dashboard from './Dashboard.jsx';
import Profile from './Profile.jsx';
import Chatroom from "./Chatroom.jsx";
import SearchResults from "./Search_results.jsx";
import Signin from './Signin';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ClubCreate from './ClubCreate';
import JoinClub from './JoinClub';
import ClubPosts from './ClubPosts';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <Router>
      <AuthProvider>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/profile" element={<SetProfile />} />
          <Route path="/preference" element={<Preference/>} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/search/:id" element={<SearchResults />} />
          <Route path="/user_profile" element={<Profile />} />
          <Route path="/chat" element={<Chatroom />} />
          <Route path="/club-create" element={<ClubCreate />} />
          <Route path="/club-join" element={<JoinClub />} />
          <Route path="/club-posts/:clubId" element={<ClubPosts />} />
        </Routes>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

