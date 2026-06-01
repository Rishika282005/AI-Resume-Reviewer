"use client";

import { useState } from "react";
import API from "../services/api";

interface Message {
  role: string;
  content: string;
}

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = async () => {
    if (!message) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await API.post("/chat", {
        message,
      });

      const botMessage = {
        role: "assistant",
        content: res.data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
    }

    setMessage("");
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl mt-6">
      <h2 className="text-2xl font-bold mb-4">
        Resume Chatbot
      </h2>

      <div className="h-80 overflow-y-auto border border-slate-700 p-4 rounded-lg mb-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 ${
              msg.role === "user"
                ? "text-blue-400"
                : "text-green-400"
            }`}
          >
            <strong>{msg.role}:</strong> {msg.content}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 p-3 rounded-lg text-black"
        />

        <button
          onClick={sendMessage}
          className="bg-green-500 px-5 py-3 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}