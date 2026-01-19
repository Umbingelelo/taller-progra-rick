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
      className="block group bg-rm-gray rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-rm-green/20 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col"
    >
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-white truncate group-hover:text-rm-green transition-colors mb-1">
          {character.name}
        </h2>
        
        <StatusBadge status={character.status} />
        
        <div className="mt-4 space-y-2 text-sm text-gray-300">
          <div>
            <span className="text-gray-400 text-xs uppercase tracking-wider block">Last known location:</span>
            <span className="hover:text-white transition-colors block truncate">{character.location.name}</span>
          </div>
          <div>
            <span className="text-gray-400 text-xs uppercase tracking-wider block">First seen in:</span>
             {/* Origin can be 'unknown' url, handled simply here */}
            <span className="hover:text-white transition-colors block truncate">{character.origin.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CharacterCard;