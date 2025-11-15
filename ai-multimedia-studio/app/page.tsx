'use client';

import { useEffect } from 'react';
import axios from 'axios';
import Hero from '@/components/Hero';
import TextToImage from '@/components/TextToImage';
import ImageToImage from '@/components/ImageToImage';
import TextToVideo from '@/components/TextToVideo';
import ImageToVideo from '@/components/ImageToVideo';
import ChatWidget from '@/components/ChatWidget';
import Gallery from '@/components/Gallery';
import ApiKeyConfig from '@/components/ApiKeyConfig';

export default function Home() {
  useEffect(() => {
    // Set up axios interceptor to add API key to all requests
    const interceptor = axios.interceptors.request.use((config) => {
      const apiKey = localStorage.getItem('openai_api_key');
      if (apiKey) {
        config.headers['x-api-key'] = apiKey;
      }
      return config;
    });

    return () => {
      axios.interceptors.request.eject(interceptor);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* API Key Configuration */}
      <ApiKeyConfig />

      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Generation Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <TextToImage />
          <ImageToImage />
          <TextToVideo />
          <ImageToVideo />
        </div>

        {/* Gallery */}
        <Gallery />
      </div>

      {/* Floating Chat Widget */}
      <ChatWidget />

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>AI Studio 2050 - Powered by Advanced AI Technology</p>
        <p className="mt-2">Create unlimited ultra-quality content with ease</p>
      </footer>
    </main>
  );
}
