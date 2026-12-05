import React from 'react';
import { EmptyState } from './EmptyState';
import { SkeletonLoader } from './SkeletonLoader';
import { cn } from '../../utils/cn';

export function DataTable({
  columns = [],
  data = [],
  renderRow,
  keyExtractor = (item, index) => item.id || index,
  loading = false,
  emptyTitle = 'No data available',
  emptyDescription = 'No records match your current criteria.',
  emptyActionLabel,
  onEmptyAction,
  minWidth = 'min-w-[680px]',
  footer,
  className = '',
}) {
  if (loading) {
    return <SkeletonLoader type="table" lines={5} className={className} />;
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        'w-full rounded-xl border border-brand-border bg-brand-card shadow-subtle overflow-hidden',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className={cn('w-full text-left text-xs border-collapse', minWidth)}>
          <thead>
            <tr className="border-b border-brand-border bg-brand-bg text-brand-muted uppercase font-semibold tracking-wider text-[11px]">
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  className={cn(
                    'py-3 px-4',
                    col.align === 'right'
                      ? 'text-right'
                      : col.align === 'center'
                      ? 'text-center'
                      : 'text-left',
                    col.className
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border text-brand-dark">
            {data.map((item, index) => {
              if (renderRow) {
                return renderRow(item, index);
              }
              return (
                <tr
                  key={keyExtractor(item, index)}
                  className="hover:bg-brand-bg/60 transition-colors"
                >
                  {columns.map((col, cIdx) => (
                    <td
                      key={col.key || cIdx}
                      className={cn(
                        'py-3.5 px-4',
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left',
                        col.className
                      )}
                    >
                      {col.render ? col.render(item, index) : item[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
export default DataTable;
