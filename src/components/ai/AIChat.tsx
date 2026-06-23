"use client";

import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!message.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setReply(data.reply);
      } else {
        setReply("Something went wrong.");
      }

    } catch (error) {
      console.error(error);
      setReply("Error contacting AI.");
    }

    setLoading(false);
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-xl">

      <h2 className="mb-6 text-2xl font-bold">
        🤖 AI Health Assistant
      </h2>

      <textarea
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Describe your symptoms or ask a medical question..."
        className="w-full rounded-2xl border p-4 outline-none"
      />

      <button
        onClick={askAI}
        disabled={loading}
        className="mt-4 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {reply && (
        <div className="mt-6 rounded-2xl bg-slate-100 p-4">
          <h3 className="font-bold">AI Response</h3>
          <p className="mt-2 whitespace-pre-wrap">{reply}</p>
        </div>
      )}

    </div>
  );
}