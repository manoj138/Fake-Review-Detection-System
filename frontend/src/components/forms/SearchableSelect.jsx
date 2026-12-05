import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

export function SearchableSelect({
  id,
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option...',
  searchPlaceholder = 'Search options...',
  emptyText = 'No matching options',
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  clearable = true,
  size = 'md',
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const normalized = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === 'object' ? opt : { value: opt, label: String(opt) }
      ),
    [options]
  );

  const selectedOption = normalized.find((o) => o.value === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter((o) => o.label.toLowerCase().includes(q));
  }, [normalized, query]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setHighlightedIndex(0);
      setTimeout(() => searchInputRef.current?.focus(), 10);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const handleSelect = (optValue) => {
    onChange && onChange(optValue);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (!isOpen && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')) {
      e.preventDefault();
      setIsOpen(true);
      return;
    }
    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(prev + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filtered[highlightedIndex]) {
      e.preventDefault();
      handleSelect(filtered[highlightedIndex].value);
    }
  };

  return (
    <FormField
      id={id}
      label={label}
      required={required}
      optional={optional}
      helperText={helperText}
      error={error}
      success={success}
      className={className}
    >
      {({ fieldId, describedBy, hasError }) => (
        <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
          <button
            id={fieldId}
            type="button"
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onClick={() => !disabled && setIsOpen((prev) => !prev)}
            className={cn(
              'w-full border flex items-center justify-between gap-2 text-left transition-all duration-150 focus:outline-none',
              CONTROL_SIZE_CLASSES[size],
              getControlStateClasses({ error, success, disabled }),
              !disabled && 'cursor-pointer'
            )}
          >
            <span className={cn('truncate', !selectedOption && 'text-brand-subtle/80')}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>

            <div className="flex items-center gap-1 flex-shrink-0">
              {clearable && selectedOption && !disabled && (
                <span
                  role="button"
                  tabIndex={-1}
                  aria-label="Clear selection"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange && onChange('');
                  }}
                  className="p-0.5 rounded text-brand-subtle hover:text-brand-dark"
                >
                  <X className="w-3.5 h-3.5" />
                </span>
              )}
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-brand-subtle transition-transform duration-150',
                  isOpen && 'rotate-180'
                )}
              />
            </div>
          </button>

          {isOpen && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-brand-border rounded-xl shadow-popover z-50 overflow-hidden animate-slide-up">
              <div className="p-2 border-b border-brand-border flex items-center gap-2 bg-brand-bg/50">
                <Search className="w-3.5 h-3.5 text-brand-subtle flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  placeholder={searchPlaceholder}
                  className="w-full text-xs bg-transparent text-brand-dark placeholder:text-brand-subtle focus:outline-none"
                />
              </div>

              <ul role="listbox" className="max-h-52 overflow-y-auto p-1 space-y-0.5">
                {filtered.length === 0 ? (
                  <li className="px-3 py-4 text-center text-xs text-brand-muted">
                    {emptyText}
                  </li>
                ) : (
                  filtered.map((opt, idx) => {
                    const isSelected = opt.value === value;
                    const isHighlighted = idx === highlightedIndex;
                    return (
                      <li key={opt.value}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          onClick={() => handleSelect(opt.value)}
                          className={cn(
                            'w-full flex items-center justify-between gap-2 px-3 py-2 text-xs rounded-lg text-left transition-colors',
                            isHighlighted && 'bg-brand-surface',
                            isSelected
                              ? 'text-brand-primary font-semibold bg-brand-primary/5'
                              : 'text-brand-dark'
                          )}
                        >
                          <span className="truncate">{opt.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-brand-primary flex-shrink-0" />}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </div>
      )}
    </FormField>
  );
}
export default SearchableSelect;
