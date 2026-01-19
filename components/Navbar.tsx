import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-gray-900/80 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Portal Effect */}
            <div className="absolute inset-0 bg-rm-green rounded-full blur-md opacity-70 group-hover:opacity-100 group-hover:blur-lg transition-all duration-300 animate-pulse"></div>
            <div className="relative w-10 h-10 rounded-full bg-black flex items-center justify-center border-2 border-rm-green overflow-hidden z-10 group-hover:scale-105 transition-transform">
              <span className="font-black text-xs text-rm-green">R&M</span>
            </div>
          </div>
          
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black tracking-tighter text-white group-hover:text-rm-green transition-colors leading-none">
              Rick & Morty
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold group-hover:text-white transition-colors">
              Explorer
            </span>
          </div>
        </Link>
        <nav>
          <a 
            href="https://rickandmortyapi.com/" 
            target="_blank" 
            rel="noreferrer"
            className="px-4 py-2 rounded-full text-sm font-semibold text-gray-300 hover:text-black hover:bg-rm-green transition-all duration-300 border border-transparent hover:border-rm-green hover:shadow-[0_0_15px_rgba(151,206,76,0.5)]"
          >
            API Docs
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;