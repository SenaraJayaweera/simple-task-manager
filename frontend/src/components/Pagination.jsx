export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {/* Prev Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-xl text-sm font-bold bg-black border border-green-400 text-green-400 hover:bg-green-500 hover:text-black shadow-[0_0_10px_rgba(34,197,94,0.6)] disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
      >
        Prev
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 rounded-xl text-sm font-bold transition-all active:scale-95 ${
            currentPage === page
              ? "bg-green-500 text-black border border-green-400 shadow-[0_0_12px_rgba(34,197,94,0.7)]"
              : "bg-black border border-slate-700 text-slate-400 hover:border-green-400 hover:text-green-400 shadow-[0_0_8px_rgba(34,197,94,0.4)]"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-xl text-sm font-bold bg-black border border-green-400 text-green-400 hover:bg-green-500 hover:text-black shadow-[0_0_10px_rgba(34,197,94,0.6)] disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
      >
        Next
      </button>
    </div>
  );
}
