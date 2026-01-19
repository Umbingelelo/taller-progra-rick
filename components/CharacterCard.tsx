import React from 'react';
import { Link } from 'react-router-dom';
import { Character } from '../types';
import StatusBadge from './StatusBadge';

interface CharacterCardProps {
  character: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  return (
    <Link 
      to={`/character/${character.id}`}
      className="group relative flex flex-col h-full bg-gray-800/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/5 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(151,206,76,0.3)] hover:border-rm-green/50 hover:bg-gray-800/80"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
          loading="lazy"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Floating Status Badge */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
           <StatusBadge status={character.status} />
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow relative z-10">
        <h2 className="text-xl font-black text-white truncate group-hover:text-rm-green transition-colors mb-4 drop-shadow-md">
          {character.name}
        </h2>
        
        <div className="mt-auto space-y-3">
          <div className="group/item">
            <span className="text-gray-500 text-[10px] uppercase tracking-widest font-semibold block mb-0.5">Last Location</span>
            <span className="text-sm text-gray-300 hover:text-white transition-colors block truncate">{character.location.name}</span>
          </div>
          <div className="group/item">
            <span className="text-gray-500 text-[10px] uppercase tracking-widest font-semibold block mb-0.5">Origin</span>
            <span className="text-sm text-gray-300 hover:text-white transition-colors block truncate">{character.origin.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CharacterCard;