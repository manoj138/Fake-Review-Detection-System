import React from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = 'Search...',
  className = '',
  size = 'md',
  ...props
}) {
  const sizeStyles = {
    sm: 'h-9 text-xs pl-8 pr-7 rounded-lg',
    md: 'h-10 text-sm pl-9 pr-8 rounded-lg',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5 left-2.5',
    md: 'w-4 h-4 left-3',
  };

  return (
    <div className={cn('relative flex items-center', className)}>
      <Search
        className={cn('absolute text-brand-subtle pointer-events-none', iconSizes[size])}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={props['aria-label'] || placeholder}
        className={cn(
          'w-full bg-white border border-brand-border text-brand-dark placeholder:text-brand-subtle/75 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-primary/15 focus:border-brand-primary transition-all duration-150',
          sizeStyles[size]
        )}
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={() => (onClear ? onClear() : onChange(''))}
          className="absolute right-2.5 text-brand-subtle hover:text-brand-dark transition-colors p-0.5 rounded"
          title="Clear search"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
export default SearchInput;
