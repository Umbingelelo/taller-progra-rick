import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[50vh]">
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer Portal Glow */}
        <div className="absolute inset-0 bg-rm-green rounded-full blur-xl opacity-20 animate-pulse"></div>
        
        {/* Spinning Rings */}
        <div className="absolute inset-0 border-4 border-transparent border-t-rm-green border-l-rm-green/50 rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-transparent border-b-cyan-400 border-r-cyan-400/50 rounded-full animate-spin reverse-spin duration-1000"></div>
        <div className="absolute inset-4 border-4 border-transparent border-t-yellow-300 border-l-yellow-300/50 rounded-full animate-spin duration-1500"></div>
        
        {/* Center */}
        <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center z-10 border border-gray-800">
           <span className="text-2xl animate-bounce">🧪</span>
        </div>
      </div>
      <p className="mt-8 text-rm-green font-mono text-sm tracking-widest uppercase animate-pulse">Loading Multiverse...</p>
    </div>
  );
};

export default Loader;