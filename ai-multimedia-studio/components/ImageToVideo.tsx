'use client';

import { useState } from 'react';
import axios from 'axios';

export default function ImageToVideo() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [motion, setMotion] = useState('zoom-in');
  const [duration, setDuration] = useState(5);
  const [loading, setLoading] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [error, setError] = useState('');

  const motionOptions = [
    { value: 'zoom-in', label: 'Zoom In' },
    { value: 'zoom-out', label: 'Zoom Out' },
    { value: 'pan-left', label: 'Pan Left' },
    { value: 'pan-right', label: 'Pan Right' },
    { value: 'rotate', label: 'Rotate' },
  ];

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

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('motion', motion);
      formData.append('duration', duration.toString());

      const response = await axios.post('/api/image-to-video', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setGeneratedVideo(response.data.videoUrl);

      // Save to history
      const history = JSON.parse(localStorage.getItem('videoHistory') || '[]');
      history.unshift({ type: 'image-to-video', motion, url: response.data.videoUrl, timestamp: Date.now() });
      localStorage.setItem('videoHistory', JSON.stringify(history.slice(0, 50)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create video');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedVideo) {
      const link = document.createElement('a');
      link.href = generatedVideo;
      link.download = `ai-animated-${Date.now()}.mp4`;
      link.click();
    }
  };

  return (
    <div className="glass-effect rounded-3xl p-8 animate-pulse-glow" style={{ animationDelay: '1.5s' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-2xl">
          🎥
        </div>
        <h2 className="text-3xl font-bold text-pink-400">Image to Video</h2>
      </div>

      <div className="space-y-4">
        <div className="border-2 border-dashed border-pink-500/30 rounded-xl p-6 text-center hover:border-pink-500/60 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="video-image-upload"
          />
          <label htmlFor="video-image-upload" className="cursor-pointer">
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
            ) : (
              <div className="py-8">
                <div className="text-6xl mb-4">🖼️</div>
                <p className="text-gray-400">Click to upload an image</p>
              </div>
            )}
          </label>
        </div>

        <div className="space-y-2">
          <label className="text-gray-300 text-sm">Motion Effect</label>
          <select
            value={motion}
            onChange={(e) => setMotion(e.target.value)}
            className="w-full bg-black/30 border border-pink-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500"
          >
            {motionOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-gray-300 text-sm">Duration: {duration} seconds</label>
          <input
            type="range"
            min="3"
            max="10"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full h-2 bg-black/30 rounded-lg appearance-none cursor-pointer accent-pink-500"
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
          className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Creating Video...
            </span>
          ) : (
            'Create Video'
          )}
        </button>

        {generatedVideo && (
          <div className="mt-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-pink-500/50">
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
