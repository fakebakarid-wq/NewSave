'use client';

export default function Hero() {
  return (
    <div className="relative min-h-[40vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
          AI Studio 2050
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Create unlimited ultra-quality images and videos with cutting-edge AI technology
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
          <div className="glass-effect px-6 py-3 rounded-full">
            <span className="text-cyan-400">✨</span> Text to Image
          </div>
          <div className="glass-effect px-6 py-3 rounded-full">
            <span className="text-purple-400">🎨</span> Image to Image
          </div>
          <div className="glass-effect px-6 py-3 rounded-full">
            <span className="text-teal-400">🎬</span> Text to Video
          </div>
          <div className="glass-effect px-6 py-3 rounded-full">
            <span className="text-pink-400">🎥</span> Image to Video
          </div>
        </div>
      </div>
    </div>
  );
}
