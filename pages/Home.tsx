import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCharacters } from '../services/api';
import { Character, Info } from '../types';
import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import Filters from '../components/Filters';

// Debounce hook implementation within component file for simplicity in this structure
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

  // Filter States (Initialize from URL if possible)
  const initialPage = parseInt(searchParams.get('page') || '1', 10);
  const [page, setPage] = useState(initialPage);
  const [name, setName] = useState(searchParams.get('name') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');
  const [gender, setGender] = useState(searchParams.get('gender') || '');

  // Debounced search term to prevent excessive API calls
  const debouncedName = useDebounce(name, 500);

  // Sync state with URL params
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
        setError('No characters found matching your filters.');
      } else {
        setError('Something went wrong traversing the multiverse.');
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
    setPage(1); // Reset to page 1 on filter change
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
    <div className="w-full">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          The <span className="text-rm-green">Multiverse</span>
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Explore characters from across the dimensions. Use the filters below to find your specific Morty.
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
        <div className="text-center py-20 bg-gray-800/50 rounded-2xl border border-gray-700 border-dashed">
          <div className="text-6xl mb-4">🤷‍♂️</div>
          <h2 className="text-2xl font-bold text-gray-300 mb-2">Wubba Lubba Dub Dub!</h2>
          <p className="text-gray-500">{error}</p>
          <button 
            onClick={clearFilters}
            className="mt-6 px-6 py-2 bg-rm-green text-black font-bold rounded-lg hover:bg-green-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>

          <Pagination 
            currentPage={page}
            totalPages={info?.pages || 0}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default Home;