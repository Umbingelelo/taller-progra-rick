import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
           {/* Simple portal-like circle CSS */}
          <div className="w-10 h-10 rounded-full bg-rm-green animate-pulse group-hover:scale-110 transition-transform flex items-center justify-center text-black font-bold text-xs shadow-[0_0_15px_rgba(151,206,76,0.7)]">
            R&M
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tighter text-white group-hover:text-rm-green transition-colors">
            Rick & Morty <span className="font-light text-gray-400">Wiki</span>
          </span>
        </Link>
        <nav>
          <a 
            href="https://rickandmortyapi.com/" 
            target="_blank" 
            rel="noreferrer"
            className="text-sm font-medium text-gray-400 hover:text-rm-green transition-colors"
          >
            API Docs
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;