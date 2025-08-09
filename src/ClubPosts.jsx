import React, { useState, useEffect, useCallback } from 'react';
//import { useNavigate } from "react-router-dom";
//import { useAuth } from './context/AuthContext';

const ClubPosts = ({ clubId }) => {
  const [posts, setPosts] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  const fetchPosts = useCallback(() => {
    fetch(`http://localhost/api/get_club_posts.php?club_id=${clubId}`)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, [clubId]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]); 

  const handlePost = () => {
    fetch("http://localhost/api/post_club_msg.php", {
      method: "POST",
      body: JSON.stringify({
        club_id: clubId,
        user_id: localStorage.getItem("uid"),
        message: newMsg,
      }),
    }).then(() => {
      setNewMsg("");
      fetchPosts(); 
    });
  };

  return (
    <div className="club-posts">
      <h3>Club Messages</h3>
      <div>
        <input
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          placeholder="Write a message..."
        />
        <button onClick={handlePost}>Post</button>
      </div>
      {posts.map((msg, index) => (
        <div key={index}>
          <strong>{msg.username}:</strong> {msg.message}
        </div>
      ))}
    </div>
  );
};

export default ClubPosts;
