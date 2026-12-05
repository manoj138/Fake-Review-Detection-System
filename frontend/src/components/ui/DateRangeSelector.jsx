import React from 'react';
import { cn } from '../../utils/cn';

export function DateRangeSelector({
  value = '30d',
  onChange,
  options = ['7d', '30d', '90d'],
  size = 'sm',
  className = '',
}) {
  const sizeStyles = {
    sm: 'px-2.5 sm:px-3 py-1 text-xs',
    md: 'px-3 sm:px-4 py-1.5 text-xs sm:text-sm',
  };

  return (
    <div
      className={cn(
        'inline-flex p-1 bg-brand-card border border-brand-border rounded-lg shadow-subtle',
        className
      )}
      role="group"
      aria-label="Select date range"
    >
      {options.map((opt) => {
        const key = typeof opt === 'object' ? opt.value : opt;
        const label = typeof opt === 'object' ? opt.label : opt.toUpperCase();
        const isActive = value === key;

        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange && onChange(key)}
            className={cn(
              'font-semibold font-mono tabular-nums rounded-md transition-all duration-150 cursor-pointer',
              sizeStyles[size],
              isActive
                ? 'bg-brand-primary text-white shadow-subtle'
                : 'text-brand-muted hover:text-brand-dark hover:bg-brand-surface'
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
export default DateRangeSelector;
