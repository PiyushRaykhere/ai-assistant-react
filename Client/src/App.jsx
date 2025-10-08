import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [chatHistory, setChatHistory] = useState([]);

  async function Askai(prompt) {
    const res = await fetch("http://localhost:5000/api/askai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    return data.response;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    let prompt = e.target[0].value;

    let resp = await Askai(prompt);

    setChatHistory(prev => [...prev, { question: prompt, answer: resp }]);
    e.target[0].value = '';
  }

  return (
    <div className="container">
      <h2 className="response-title">Chat History</h2>
      <section className="chat-history">
        {chatHistory.map((chat, index) => (
          <div key={index} className="chat-box">
            <p className='que'><strong>You:</strong> {chat.question}</p>
            <p><strong>AI:</strong> {chat.answer}</p>
          </div>
        ))}
      </section>

      <hr className="divider" />

      <section className='sec1'>
        <h1 className="title">Ask To AI Assistant</h1>
        <form onSubmit={handleSubmit} className="form">
          <input type="text" placeholder="Type your message..." className="input" />
          <button className="button">Ask</button>
        </form>
      </section>
    </div>
  );
}
