import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCharacterById, getEpisodesByIds } from '../services/api';
import { Character, Episode } from '../types';
import Loader from '../components/Loader';
import StatusBadge from '../components/StatusBadge';

const CharacterDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [character, setCharacter] = useState<Character | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const charData = await getCharacterById(id);
        setCharacter(charData);

        // Fetch episodes in parallel once we have character data
        if (charData.episode.length > 0) {
          const episodeData = await getEpisodesByIds(charData.episode);
          setEpisodes(episodeData);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load character details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <Loader />;

  if (error || !character) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-red-400 mb-4">{error || "Character not found"}</h2>
        <Link to="/" className="text-rm-green hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back
      </button>

      <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-2/5 relative">
          <img 
            src={character.image} 
            alt={character.name} 
            className="w-full h-full object-cover min-h-[300px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 md:bg-gradient-to-r md:from-transparent md:to-gray-800/80"></div>
        </div>

        {/* Info Section */}
        <div className="p-8 md:w-3/5 flex flex-col justify-center">
          <h1 className="text-4xl font-black text-white mb-2">{character.name}</h1>
          
          <div className="mb-6">
            <StatusBadge status={character.status} />
          </div>

          <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Species</span>
              <span className="text-lg text-white font-medium">{character.species}</span>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Gender</span>
              <span className="text-lg text-white font-medium">{character.gender}</span>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Origin</span>
              <span className="text-lg text-white font-medium hover:text-rm-green transition-colors cursor-default">
                {character.origin.name}
              </span>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Location</span>
              <span className="text-lg text-white font-medium hover:text-rm-green transition-colors cursor-default">
                {character.location.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Episodes Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-rm-green">Episodes</span>
          <span className="text-sm bg-gray-700 text-gray-300 py-1 px-3 rounded-full font-normal">
            {episodes.length}
          </span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {episodes.map((ep) => (
            <div 
              key={ep.id}
              className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 hover:bg-gray-800 hover:border-rm-green/50 transition-all flex justify-between items-center group"
            >
              <div>
                <p className="font-bold text-gray-200 group-hover:text-white">{ep.episode}</p>
                <p className="text-sm text-gray-400 truncate">{ep.name}</p>
              </div>
              <span className="text-xs text-gray-500 font-mono">{ep.air_date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;