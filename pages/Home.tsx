import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCharacters } from '../services/api';
import { Character, Info } from '../types';
import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import Filters from '../components/Filters';

// Debounce hook implementation
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const Home: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const initialPage = parseInt(searchParams.get('page') || '1', 10);
  const [page, setPage] = useState(initialPage);
  const [name, setName] = useState(searchParams.get('name') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');
  const [gender, setGender] = useState(searchParams.get('gender') || '');

  const debouncedName = useDebounce(name, 500);

  // Sync state with URL
  useEffect(() => {
    const params: any = {};
    if (page > 1) params.page = page.toString();
    if (debouncedName) params.name = debouncedName;
    if (status) params.status = status;
    if (gender) params.gender = gender;
    setSearchParams(params);
  }, [page, debouncedName, status, gender, setSearchParams]);

  // Data Fetching
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCharacters({
        page,
        name: debouncedName,
        status,
        gender
      });
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err: any) {
      setCharacters([]);
      setInfo(null);
      if (err.message === 'NOT_FOUND') {
        setError('No characters found in this dimension.');
      } else {
        setError('Portal gun malfunction. Try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [page, debouncedName, status, gender]);

  // Effect to trigger fetch
  useEffect(() => {
    fetchData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchData]);

  // Handlers
  const handlePageChange = (newPage: number) => setPage(newPage);
  
  const handleSearchChange = (val: string) => {
    setName(val);
    setPage(1);
  };
  
  const handleStatusChange = (val: string) => {
    setStatus(val);
    setPage(1);
  };

  const handleGenderChange = (val: string) => {
    setGender(val);
    setPage(1);
  };

  const clearFilters = () => {
    setName('');
    setStatus('');
    setGender('');
    setPage(1);
  };

  return (
    <div className="w-full relative">
      {/* Decorative background elements for Hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rm-green/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="text-center py-12 md:py-20">
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rm-green via-white to-cyan-400 mb-6 drop-shadow-[0_0_25px_rgba(151,206,76,0.5)] animate-float">
          The Multiverse
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Access the Citidel's database. Find details on every <span className="text-rm-green font-bold">Rick</span>, <span className="text-yellow-400 font-bold">Morty</span>, and alien species across the infinite dimensions.
        </p>
      </div>

      <Filters 
        search={name}
        status={status}
        gender={gender}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onGenderChange={handleGenderChange}
        onClear={clearFilters}
      />

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-24 bg-gray-800/30 backdrop-blur-sm rounded-3xl border border-dashed border-gray-700">
          <div className="text-7xl mb-6 opacity-80">🧪</div>
          <h2 className="text-3xl font-bold text-white mb-2">Wubba Lubba Dub Dub!</h2>
          <p className="text-gray-400 text-lg mb-6">{error}</p>
          <button 
            onClick={clearFilters}
            className="px-8 py-3 bg-rm-green hover:bg-rm-green-dark text-black font-bold rounded-xl shadow-[0_0_15px_rgba(151,206,76,0.4)] hover:shadow-[0_0_25px_rgba(151,206,76,0.6)] transition-all transform hover:-translate-y-1"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {characters.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>

          <div className="mt-12">
            <Pagination 
              currentPage={page}
              totalPages={info?.pages || 0}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Home;