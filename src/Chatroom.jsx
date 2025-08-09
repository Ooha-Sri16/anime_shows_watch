import React, { useEffect, useState } from "react";
import "./Chatroom.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from './context/AuthContext';

export default function Chatroom() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); 
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost/chat_backend.php");
      setMessages(res.data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  const sendMessage = async () => {
    if (input.trim() === "") return;
    try {
      await axios.post("http://localhost/chat_backend.php", {
        message: input,
        username: "Anonymous", 
      });
      setInput("");
      fetchMessages();
    } catch (err) {
      console.error("Error sending message:", err);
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
    <div className="chatroom-container">
      <div className="chat-header">Community Chatroom</div>
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className="chat-message">
            <span className="user">{msg.username}:</span> {msg.message}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  </>
  );
}
