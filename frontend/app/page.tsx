'use client';

import { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const sendPrompt = async () => {
    if (!prompt) return;

    try {
      setLoading(true);

      const res = await axios.post(
        'http://localhost:5001/api/chat',
        {
          prompt,
        }
      );

      setResult(res.data.result);
    } catch (err) {
      console.error(err);
      setResult('Error connecting to backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-10">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">
          AI Automation Assistant
        </h1>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask something about automation..."
          className="w-full h-40 p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none resize-none"
        />

        <button
          onClick={sendPrompt}
          disabled={loading}
          className="mt-4 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >
          {loading ? 'Loading...' : 'Send'}
        </button>

        <div className="mt-10 bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <ReactMarkdown>
            {result}
          </ReactMarkdown>
        </div>
      </div>
    </main>
  );
}