"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
}

export default function Pagination({ 
  currentPage = 1, 
  totalPages = 5 
}: PaginationProps) {
  
  const renderPageNumbers = () => {
    const pages = [];
    
    // Show first page
    pages.push(
      <button
        key={1}
        className={`px-3 py-1 rounded-md transition-colors ${
          currentPage === 1
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-200 text-gray-700"
        }`}
      >
        1
      </button>
    );

    // Show ellipsis if needed
    if (currentPage > 3) {
      pages.push(
        <span key="ellipsis-start" className="px-2 text-gray-400">
          ...
        </span>
      );
    }

    // Show pages around current page
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(
        <button
          key={i}
          className={`px-3 py-1 rounded-md transition-colors ${
            currentPage === i
              ? "bg-blue-500 text-white"
              : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          {i}
        </button>
      );
    }

    // Show ellipsis if needed
    if (currentPage < totalPages - 2) {
      pages.push(
        <span key="ellipsis-end" className="px-2 text-gray-400">
          ...
        </span>
      );
    }

    // Show last page if more than 1 page
    if (totalPages > 1) {
      pages.push(
        <button
          key={totalPages}
          className={`px-3 py-1 rounded-md transition-colors ${
            currentPage === totalPages
              ? "bg-blue-500 text-white"
              : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          {totalPages}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-between mt-6 px-4">
      {/* Previous Button */}
      <button
        disabled={currentPage === 1}
        className="flex items-center gap-2 px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-700 font-medium"
      >
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1 text-sm font-medium">
        {renderPageNumbers()}
      </div>

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-700 font-medium"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
