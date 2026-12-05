import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Select } from '../forms/Select';
import { cn } from '../../utils/cn';

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  rowsPerPage,
  onRowsPerPageChange,
  totalItems,
  className = '',
}) {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endItem = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row items-center justify-between gap-3 py-3 px-4 border-t border-brand-border bg-white text-xs text-brand-muted',
        className
      )}
    >
      {/* Items count summary & rows select */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 w-full sm:w-auto text-center sm:text-left tabular-nums">
        <span>
          Showing <strong className="font-semibold text-brand-dark">{startItem}</strong>–
          <strong className="font-semibold text-brand-dark">{endItem}</strong> of{' '}
          <strong className="font-semibold text-brand-dark">{totalItems}</strong>
        </span>

        {onRowsPerPageChange && (
          <div className="flex items-center gap-1.5 ml-2">
            <span>Rows:</span>
            <Select
              aria-label="Rows per page"
              size="sm"
              value={String(rowsPerPage)}
              onChange={(val) => onRowsPerPageChange(Number(val))}
              options={[
                { value: '5', label: '5' },
                { value: '8', label: '8' },
                { value: '15', label: '15' },
                { value: '25', label: '25' },
              ]}
              className="w-16"
              selectClassName="h-7 py-0 pl-2 pr-6 text-xs"
            />
          </div>
        )}
      </div>

      {/* Page controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-1.5 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border border-brand-border text-brand-dark hover:bg-brand-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="Previous page"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="px-2 font-medium text-brand-dark text-xs whitespace-nowrap tabular-nums">
          Page {currentPage} of {Math.max(1, totalPages)}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-1.5 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border border-brand-border text-brand-dark hover:bg-brand-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="Next page"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
export default Pagination;
