import React from 'react';

interface FilterProps {
  search: string;
  status: string;
  gender: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onClear: () => void;
}

const Filters: React.FC<FilterProps> = ({ 
  search, status, gender, 
  onSearchChange, onStatusChange, onGenderChange, onClear 
}) => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl mb-8 shadow-xl border border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search Input */}
        <div className="md:col-span-6 lg:col-span-5 relative">
          <input
            type="text"
            placeholder="Search characters (e.g. Rick)..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-rm-green focus:border-transparent text-white placeholder-gray-500 transition-all"
          />
          <svg className="absolute left-4 top-3.5 h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Status Select */}
        <div className="md:col-span-3 lg:col-span-3">
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full h-12 px-4 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-rm-green text-white appearance-none cursor-pointer"
          >
            <option value="">Status: All</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        {/* Gender Select */}
        <div className="md:col-span-3 lg:col-span-3">
          <select
            value={gender}
            onChange={(e) => onGenderChange(e.target.value)}
            className="w-full h-12 px-4 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-rm-green text-white appearance-none cursor-pointer"
          >
            <option value="">Gender: All</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>
      
      {/* Active Filter Badges / Clear Button */}
      {(search || status || gender) && (
        <div className="mt-4 flex items-center justify-between animate-fade-in">
          <span className="text-xs text-gray-400">Filtering results...</span>
          <button 
            onClick={onClear}
            className="text-sm text-red-400 hover:text-red-300 hover:underline flex items-center gap-1"
          >
            <span>×</span> Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Filters;