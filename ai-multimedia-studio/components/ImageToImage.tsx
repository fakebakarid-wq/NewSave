'use client';

import { useState } from 'react';
import axios from 'axios';

export default function ImageToImage() {
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile) {
      setError('Please upload an image');
      return;
    }
    if (!prompt.trim()) {
      setError('Please enter a transformation prompt');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('prompt', prompt);

      const response = await axios.post('/api/image-to-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setGeneratedImage(response.data.imageUrl);

      // Save to history
      const history = JSON.parse(localStorage.getItem('imageHistory') || '[]');
      history.unshift({ type: 'image-to-image', prompt, url: response.data.imageUrl, timestamp: Date.now() });
      localStorage.setItem('imageHistory', JSON.stringify(history.slice(0, 50)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to transform image');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `ai-transformed-${Date.now()}.png`;
      link.click();
    }
  };

  return (
    <div className="glass-effect rounded-3xl p-8 animate-pulse-glow" style={{ animationDelay: '0.5s' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-2xl">
          🎨
        </div>
        <h2 className="text-3xl font-bold text-purple-400">Image to Image</h2>
      </div>

      <div className="space-y-4">
        <div className="border-2 border-dashed border-purple-500/30 rounded-xl p-6 text-center hover:border-purple-500/60 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="image-upload"
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
            ) : (
              <div className="py-8">
                <div className="text-6xl mb-4">📸</div>
                <p className="text-gray-400">Click to upload an image</p>
              </div>
            )}
          </label>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="How should we transform this image? (e.g., 'Make it look like a watercolor painting')"
          className="w-full h-24 bg-black/30 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 resize-none"
        />

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-lg px-4 py-2 text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Transforming...
            </span>
          ) : (
            'Transform Image'
          )}
        </button>

        {generatedImage && (
          <div className="mt-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-purple-500/50">
              <img src={generatedImage} alt="Transformed" className="w-full h-auto" />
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
