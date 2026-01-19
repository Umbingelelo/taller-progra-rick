import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  // Calculate visible page numbers (simple window)
  const getPageNumbers = () => {
    const delta = 1;
    const range = [];
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      range.unshift("...");
    }
    if (currentPage + delta < totalPages - 1) {
      range.push("...");
    }

    range.unshift(1);
    if (totalPages !== 1) {
      range.push(totalPages);
    }
    return range;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex justify-center items-center gap-2 py-8 flex-wrap">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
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
              className={`min-w-[40px] h-10 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-rm-green text-black font-bold shadow-lg shadow-rm-green/20'
                  : 'bg-gray-800 border border-gray-700 hover:bg-gray-700 text-gray-300'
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
        className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;