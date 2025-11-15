'use client';

import { useState, useEffect } from 'react';

interface HistoryItem {
  type: string;
  prompt?: string;
  motion?: string;
  url: string;
  timestamp: number;
}

export default function Gallery() {
  const [imageHistory, setImageHistory] = useState<HistoryItem[]>([]);
  const [videoHistory, setVideoHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');

  useEffect(() => {
    const images = JSON.parse(localStorage.getItem('imageHistory') || '[]');
    const videos = JSON.parse(localStorage.getItem('videoHistory') || '[]');
    setImageHistory(images);
    setVideoHistory(videos);
  }, []);

  const handleDownload = (url: string, type: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${type}-${Date.now()}.${type.includes('video') ? 'mp4' : 'png'}`;
    link.click();
  };

  const clearHistory = () => {
    if (activeTab === 'images') {
      localStorage.removeItem('imageHistory');
      setImageHistory([]);
    } else {
      localStorage.removeItem('videoHistory');
      setVideoHistory([]);
    }
  };

  const history = activeTab === 'images' ? imageHistory : videoHistory;

  return (
    <div className="glass-effect rounded-3xl p-8 mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold gradient-text">Generation History</h2>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-red-400 hover:text-red-300 text-sm transition-colors"
          >
            Clear History
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('images')}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            activeTab === 'images'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
              : 'bg-black/30 text-gray-400 hover:text-white'
          }`}
        >
          Images ({imageHistory.length})
        </button>
        <button
          onClick={() => setActiveTab('videos')}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            activeTab === 'videos'
              ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white'
              : 'bg-black/30 text-gray-400 hover:text-white'
          }`}
        >
          Videos ({videoHistory.length})
        </button>
      </div>

      {/* Grid */}
      {history.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-6xl mb-4">📁</div>
          <p>No {activeTab} generated yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, idx) => (
            <div key={idx} className="bg-black/30 rounded-xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all group">
              {activeTab === 'images' ? (
                <img src={item.url} alt="Generated" className="w-full h-48 object-cover" />
              ) : (
                <video src={item.url} className="w-full h-48 object-cover" />
              )}
              <div className="p-4">
                <p className="text-sm text-gray-400 mb-2">
                  {item.prompt || item.motion || 'Generated content'}
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  {new Date(item.timestamp).toLocaleString()}
                </p>
                <button
                  onClick={() => handleDownload(item.url, item.type)}
                  className="w-full bg-gradient-to-r from-teal-500 to-green-600 hover:from-teal-600 hover:to-green-700 text-white text-sm font-semibold py-2 rounded-lg transition-all"
                >
                  ⬇️ Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
