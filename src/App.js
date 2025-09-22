// App.js
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
  
    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
  
    try {
      const response = await axios.get("https://api.wit.ai/message", {
        params: { q: input },
        headers: {
          Authorization: `Bearer G4FO47PI2RX6FCKNEQJX6NWMV2KVAONK`,
        },
      });
  
      const intent = response.data.intents[0]?.name || "unknown";
      const botMessage = {
        sender: "bot",
        text: intent === "greeting" ? "Hello! How can I help you?" : "I didn't understand that.",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error communicating with Wit.ai:", error);
      const errorMessage = {
        sender: "bot",
        text: "Sorry, something went wrong.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  
    setInput("");
  };

  return (
    <div className="App">
      <header className="chat-header">
        <h1>Chatbot</h1>
      </header>
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;