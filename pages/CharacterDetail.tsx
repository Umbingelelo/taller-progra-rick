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
      <div className="text-center py-32">
        <h2 className="text-3xl font-bold text-white mb-6">{error || "Character not found"}</h2>
        <Link to="/" className="px-6 py-3 bg-rm-green text-black font-bold rounded-lg hover:bg-green-400 transition-colors">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center animate-fade-in">
      {/* Immersive Background Blur */}
      <div 
        className="absolute inset-0 w-full h-full -z-10 opacity-20 blur-[100px] saturate-200 pointer-events-none"
        style={{ 
          backgroundImage: `url(${character.image})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      />

      <div className="w-full max-w-5xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-all hover:-translate-x-1 group"
        >
          <div className="p-2 rounded-full bg-gray-800/50 group-hover:bg-rm-green group-hover:text-black transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="font-semibold">Back to Search</span>
        </button>

        <div className="bg-gray-800/60 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row">
          {/* Hero Image Section */}
          <div className="md:w-2/5 relative group">
            <img 
              src={character.image} 
              alt={character.name} 
              className="w-full h-full object-cover min-h-[400px] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80 md:bg-gradient-to-r md:from-transparent md:to-gray-900/90"></div>
            
            <div className="absolute bottom-6 left-6 md:hidden">
                <h1 className="text-4xl font-black text-white drop-shadow-lg">{character.name}</h1>
                <div className="mt-2 inline-block">
                    <div className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                         <StatusBadge status={character.status} />
                    </div>
                </div>
            </div>
          </div>

          {/* Details Content */}
          <div className="p-8 md:p-12 md:w-3/5 flex flex-col">
            <div className="hidden md:block mb-6">
              <h1 className="text-5xl font-black text-white mb-3 tracking-tight">{character.name}</h1>
              <div className="inline-flex items-center gap-3 bg-gray-900/50 px-4 py-2 rounded-full border border-white/10">
                 <StatusBadge status={character.status} />
                 <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                 <span className="text-sm font-medium text-gray-300 capitalize">{character.species}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="space-y-1">
                <span className="text-rm-green text-xs font-bold uppercase tracking-widest">Gender</span>
                <p className="text-xl text-white font-semibold">{character.gender}</p>
              </div>
              <div className="space-y-1">
                <span className="text-rm-green text-xs font-bold uppercase tracking-widest">Origin</span>
                <p className="text-xl text-white font-semibold hover:text-rm-green transition-colors cursor-default truncate" title={character.origin.name}>
                  {character.origin.name}
                </p>
              </div>
              <div className="col-span-2 space-y-1 p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Last Known Location</span>
                <p className="text-2xl text-white font-bold hover:text-rm-green transition-colors cursor-default">
                  {character.location.name}
                </p>
              </div>
            </div>

            <div className="mt-auto">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-rm-green">Episodes</span>
                <span className="h-px flex-grow bg-gradient-to-r from-gray-700 to-transparent"></span>
                <span className="text-xs bg-rm-green text-black font-bold py-1 px-2.5 rounded-md">
                  {episodes.length}
                </span>
              </h2>
              
              <div className="max-h-[250px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
                {episodes.map((ep) => (
                  <div 
                    key={ep.id}
                    className="bg-black/20 p-3.5 rounded-xl border border-white/5 hover:bg-white/5 hover:border-rm-green/30 transition-all flex justify-between items-center group cursor-default"
                  >
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-rm-green bg-rm-green/10 px-2 py-1 rounded">{ep.episode}</span>
                        <p className="font-medium text-gray-300 group-hover:text-white truncate max-w-[180px] sm:max-w-xs">{ep.name}</p>
                    </div>
                    <span className="text-xs text-gray-500 font-medium whitespace-nowrap">{ep.air_date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;