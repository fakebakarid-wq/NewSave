'use client';

import { useState, useEffect } from 'react';

export default function ApiKeyConfig() {
  const [apiKey, setApiKey] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('openai_api_key');
    if (savedKey) {
      setApiKey(savedKey);
      setIsConfigured(true);
    } else {
      setShowConfig(true);
    }
  }, []);

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('openai_api_key', apiKey.trim());
      setIsConfigured(true);
      setShowConfig(false);
    }
  };

  const handleRemove = () => {
    localStorage.removeItem('openai_api_key');
    setApiKey('');
    setIsConfigured(false);
    setShowConfig(true);
  };

  if (!showConfig && isConfigured) {
    return (
      <div className="fixed top-6 right-6 z-40">
        <button
          onClick={() => setShowConfig(true)}
          className="glass-effect px-4 py-2 rounded-full text-sm text-gray-300 hover:text-white transition-colors"
        >
          ⚙️ API Settings
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="glass-effect rounded-3xl p-8 max-w-md w-full border border-cyan-500/30">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl">
            🔑
          </div>
          <h2 className="text-2xl font-bold text-cyan-400">API Configuration</h2>
        </div>

        <p className="text-gray-300 mb-6">
          Enter your OpenAI API key to enable AI generation features. Your key is stored locally and never sent to our servers.
        </p>

        <div className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm mb-2 block">OpenAI API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full bg-black/30 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Save Key
            </button>
            {isConfigured && (
              <button
                onClick={() => setShowConfig(false)}
                className="px-6 bg-black/30 hover:bg-black/50 text-white font-semibold py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
            )}
          </div>

          {isConfigured && (
            <button
              onClick={handleRemove}
              className="w-full text-red-400 hover:text-red-300 text-sm transition-colors"
            >
              Remove API Key
            </button>
          )}
        </div>

        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          <p className="text-xs text-blue-300">
            💡 <strong>Tip:</strong> Get your API key from{' '}
            <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline">
              platform.openai.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
