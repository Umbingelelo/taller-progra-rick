import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          Developed with <span className="text-red-500">♥</span> using React, TypeScript & Tailwind.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          Data provided by <a href="https://rickandmortyapi.com/" className="hover:text-rm-green underline" target="_blank" rel="noreferrer">The Rick and Morty API</a>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;