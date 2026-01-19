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
    <div className="bg-gray-800/50 backdrop-blur-xl p-6 rounded-3xl mb-12 shadow-2xl border border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Search Input */}
        <div className="md:col-span-6 lg:col-span-6 relative group">
          <input
            type="text"
            placeholder="Search characters..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-14 pl-12 pr-4 bg-gray-900/60 border border-gray-700 rounded-2xl focus:outline-none focus:border-rm-green focus:ring-2 focus:ring-rm-green/20 text-white placeholder-gray-500 transition-all font-medium group-hover:bg-gray-900/80"
          />
          <svg className="absolute left-4 top-4 h-6 w-6 text-gray-500 group-hover:text-rm-green transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Status Select */}
        <div className="md:col-span-3 lg:col-span-3 relative">
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full h-14 px-4 bg-gray-900/60 border border-gray-700 rounded-2xl focus:outline-none focus:border-rm-green focus:ring-2 focus:ring-rm-green/20 text-white appearance-none cursor-pointer hover:bg-gray-900/80 transition-all"
          >
            <option value="">Status: All</option>
            <option value="alive">🟢 Alive</option>
            <option value="dead">🔴 Dead</option>
            <option value="unknown">⚪ Unknown</option>
          </select>
          <div className="absolute right-4 top-4 pointer-events-none text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Gender Select */}
        <div className="md:col-span-3 lg:col-span-3 relative">
          <select
            value={gender}
            onChange={(e) => onGenderChange(e.target.value)}
            className="w-full h-14 px-4 bg-gray-900/60 border border-gray-700 rounded-2xl focus:outline-none focus:border-rm-green focus:ring-2 focus:ring-rm-green/20 text-white appearance-none cursor-pointer hover:bg-gray-900/80 transition-all"
          >
            <option value="">Gender: All</option>
            <option value="female">♀ Female</option>
            <option value="male">♂ Male</option>
            <option value="genderless">⚧ Genderless</option>
            <option value="unknown">? Unknown</option>
          </select>
           <div className="absolute right-4 top-4 pointer-events-none text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Active Filter Badges / Clear Button */}
      {(search || status || gender) && (
        <div className="mt-6 flex items-center justify-between animate-fade-in border-t border-white/5 pt-4">
          <div className="flex gap-2">
            <span className="text-xs font-mono text-rm-green">FILTERS ACTIVE</span>
          </div>
          <button 
            onClick={onClear}
            className="text-sm px-4 py-1.5 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all flex items-center gap-2 border border-red-500/20"
          >
            <span className="text-lg leading-none">×</span> Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default Filters;