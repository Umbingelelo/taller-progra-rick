import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-t-rm-green border-r-transparent border-b-blue-400 border-l-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-3 border-4 border-t-transparent border-r-yellow-400 border-b-transparent border-l-purple-500 rounded-full animate-spin reverse-spin duration-700"></div>
      </div>
      <p className="mt-4 text-rm-green font-mono text-sm animate-pulse">Loading Multiverse Data...</p>
    </div>
  );
};

export default Loader;