'use client';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleFirst = () => onPageChange(1);
  const handlePrevious = () => onPageChange(currentPage - 1);
  const handleNext = () => onPageChange(currentPage + 1);
  const handleLast = () => onPageChange(totalPages);

  if (totalPages <= 1) {
    return null; 
  }

  const buttonClasses = "px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-slate-700";

  return (
    <div className="flex justify-center items-center mt-8 space-x-2">
      <button
        onClick={handleFirst}
        disabled={currentPage === 1}
        className={`${buttonClasses} hidden md:inline-block`}
        aria-label="Ir a la primera página"
      >
        &laquo; Primera
      </button>
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={buttonClasses}
        aria-label="Ir a la página anterior"
      >
        Anterior
      </button>
      
      <span className="px-4 py-2 text-gray-300 font-medium">
        Página {currentPage} de {totalPages}
      </span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={buttonClasses}
        aria-label="Ir a la página siguiente"
      >
        Siguiente
      </button>
      <button
        onClick={handleLast}
        disabled={currentPage === totalPages}
        className={`${buttonClasses} hidden md:inline-block`}
        aria-label="Ir a la última página"
      >
        Última &raquo;
      </button>
    </div>
  );
}
