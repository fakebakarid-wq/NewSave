'use client';

import { useState } from 'react';
import axios from 'axios';

export default function TextToImage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('/api/generate-image', { prompt });
      setGeneratedImage(response.data.imageUrl);
      
      // Save to history
      const history = JSON.parse(localStorage.getItem('imageHistory') || '[]');
      history.unshift({ type: 'text-to-image', prompt, url: response.data.imageUrl, timestamp: Date.now() });
      localStorage.setItem('imageHistory', JSON.stringify(history.slice(0, 50)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to generate image');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `ai-image-${Date.now()}.png`;
      link.click();
    }
  };

  return (
    <div className="glass-effect rounded-3xl p-8 animate-pulse-glow">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl">
          ✨
        </div>
        <h2 className="text-3xl font-bold text-cyan-400">Text to Image</h2>
      </div>

      <div className="space-y-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your image in detail... (e.g., 'A futuristic city at sunset with flying cars')"
          className="w-full h-32 bg-black/30 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 resize-none"
        />

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-lg px-4 py-2 text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Generating...
            </span>
          ) : (
            'Generate Image'
          )}
        </button>

        {generatedImage && (
          <div className="mt-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-cyan-500/50">
              <img src={generatedImage} alt="Generated" className="w-full h-auto" />
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-gradient-to-r from-teal-500 to-green-600 hover:from-teal-600 hover:to-green-700 text-white font-semibold py-3 rounded-xl transition-all duration-300"
            >
              ⬇️ Download Image
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
