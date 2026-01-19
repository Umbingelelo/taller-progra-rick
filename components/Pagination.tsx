import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const delta = 1;
    const range = [];
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }
    if (currentPage - delta > 2) range.unshift("...");
    if (currentPage + delta < totalPages - 1) range.push("...");
    range.unshift(1);
    if (totalPages !== 1) range.push(totalPages);
    return range;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex justify-center items-center gap-2 flex-wrap bg-gray-900/40 backdrop-blur-sm p-4 rounded-2xl border border-white/5 inline-flex w-full sm:w-auto mx-auto shadow-xl">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 text-white"
      >
        Prev
      </button>

      {pages.map((page, idx) => (
        <React.Fragment key={idx}>
          {page === "..." ? (
            <span className="text-gray-500 px-2">...</span>
          ) : (
            <button
              onClick={() => onPageChange(page as number)}
              className={`w-10 h-10 rounded-lg text-sm font-bold transition-all duration-300 ${
                currentPage === page
                  ? 'bg-rm-green text-black shadow-[0_0_15px_rgba(151,206,76,0.4)] transform scale-110'
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {page}
            </button>
          )}
        </React.Fragment>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 text-white"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;