'use client';

import { useState } from 'react';
import axios from 'axios';

export default function TextToVideo() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [loading, setLoading] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/generate-video', { prompt, duration });
      setGeneratedVideo(response.data.videoUrl);

      // Save to history
      const history = JSON.parse(localStorage.getItem('videoHistory') || '[]');
      history.unshift({ type: 'text-to-video', prompt, url: response.data.videoUrl, timestamp: Date.now() });
      localStorage.setItem('videoHistory', JSON.stringify(history.slice(0, 50)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to generate video');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedVideo) {
      const link = document.createElement('a');
      link.href = generatedVideo;
      link.download = `ai-video-${Date.now()}.mp4`;
      link.click();
    }
  };

  return (
    <div className="glass-effect rounded-3xl p-8 animate-pulse-glow" style={{ animationDelay: '1s' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-2xl">
          🎬
        </div>
        <h2 className="text-3xl font-bold text-teal-400">Text to Video</h2>
      </div>

      <div className="space-y-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your video scene... (e.g., 'A drone flying over a futuristic city at night')"
          className="w-full h-32 bg-black/30 border border-teal-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 resize-none"
        />

        <div className="space-y-2">
          <label className="text-gray-300 text-sm">Duration: {duration} seconds</label>
          <input
            type="range"
            min="3"
            max="10"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full h-2 bg-black/30 rounded-lg appearance-none cursor-pointer accent-teal-500"
          />
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-lg px-4 py-2 text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Generating Video...
            </span>
          ) : (
            'Generate Video'
          )}
        </button>

        {generatedVideo && (
          <div className="mt-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-teal-500/50">
              <video src={generatedVideo} controls className="w-full h-auto" />
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition-all duration-300"
            >
              ⬇️ Download Video
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
