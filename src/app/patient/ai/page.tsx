"use client";

import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function AIPage() {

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
        setReply(data.message);
      }

    } catch (error) {

      console.error(error);

      setReply("Something went wrong.");

    }

    setLoading(false);

  };

  return (

    <DashboardLayout>

      <div className="space-y-8">

        {/* Hero */}

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 p-8 text-white shadow-2xl">

          <h1 className="text-5xl font-black">
            🤖 AI Health Assistant
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-blue-100">
            Ask anything about symptoms, medicines, diseases,
            medical reports, nutrition and healthy lifestyle.
          </p>

        </div>
                {/* AI Chat */}

        <div className="rounded-3xl bg-white p-8 shadow-2xl">

          <h2 className="text-2xl font-bold text-slate-800">
            💬 Ask AI
          </h2>

          <p className="mt-2 text-slate-500">
            Describe your symptoms or ask any health-related question.
          </p>

          <textarea
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Example: I have fever, headache and body pain for 2 days..."
            className="mt-6 w-full rounded-2xl border border-slate-300 p-5 text-lg outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "🤖 Thinking..." : "🚀 Ask AI"}
          </button>

        </div>

        {/* AI Response */}

        {reply && (

          <div className="rounded-3xl bg-white p-8 shadow-2xl">

            <h2 className="mb-5 text-2xl font-bold text-slate-800">
              🤖 AI Response
            </h2>

            <div className="rounded-2xl bg-slate-50 p-6 leading-8 text-slate-700 whitespace-pre-wrap">
              {reply}
            </div>

          </div>

        )}
                {/* AI Quick Tools */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-600 p-6 text-white shadow-xl transition hover:scale-105">

            <div className="text-5xl">🩺</div>

            <h3 className="mt-5 text-2xl font-bold">
              Symptom Checker
            </h3>

            <p className="mt-3 text-blue-100">
              Describe your symptoms and receive AI-powered suggestions.
            </p>

          </div>

          <div className="rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white shadow-xl transition hover:scale-105">

            <div className="text-5xl">💊</div>

            <h3 className="mt-5 text-2xl font-bold">
              Medicine Guide
            </h3>

            <p className="mt-3 text-green-100">
              Understand medicine usage, dosage and common precautions.
            </p>

          </div>

          <div className="rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 p-6 text-white shadow-xl transition hover:scale-105">

            <div className="text-5xl">📄</div>

            <h3 className="mt-5 text-2xl font-bold">
              Report Summary
            </h3>

            <p className="mt-3 text-purple-100">
              Simplify complex medical reports into easy-to-read summaries.
            </p>

          </div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-red-500 p-6 text-white shadow-xl transition hover:scale-105">

            <div className="text-5xl">❤️</div>

            <h3 className="mt-5 text-2xl font-bold">
              Health Tips
            </h3>

            <p className="mt-3 text-orange-100">
              Receive personalized wellness and lifestyle suggestions.
            </p>

          </div>

        </div>

        {/* AI Notice */}

        <div className="rounded-3xl border-l-8 border-yellow-500 bg-yellow-50 p-6 shadow-lg">

          <h3 className="text-xl font-bold text-yellow-700">
            ⚠️ Medical Disclaimer
          </h3>

          <p className="mt-3 leading-7 text-slate-700">
            AI responses are intended for educational purposes only.
            They are not a substitute for professional medical advice,
            diagnosis or treatment. Always consult a qualified healthcare
            provider for medical decisions.
          </p>

        </div>
              </div>

    </DashboardLayout>

  );
}