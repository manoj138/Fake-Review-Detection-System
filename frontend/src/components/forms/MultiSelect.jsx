import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { FormField, getControlStateClasses } from './FormField';

export function MultiSelect({
  id,
  label,
  value = [],
  onChange,
  options = [],
  placeholder = 'Select items...',
  searchPlaceholder = 'Filter options...',
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  maxDisplayTags = 3,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);

  const normalized = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === 'object' ? opt : { value: opt, label: String(opt) }
      ),
    [options]
  );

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
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleItem = (itemValue) => {
    if (!onChange || disabled) return;
    if (value.includes(itemValue)) {
      onChange(value.filter((v) => v !== itemValue));
    } else {
      onChange([...value, itemValue]);
    }
  };

  const selectedOptions = normalized.filter((o) => value.includes(o.value));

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
        <div ref={containerRef} className="relative">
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
              'w-full min-h-10 px-3 py-1.5 border rounded-lg flex items-center justify-between gap-2 text-left transition-all duration-150 focus:outline-none',
              getControlStateClasses({ error, success, disabled }),
              !disabled && 'cursor-pointer'
            )}
          >
            <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
              {selectedOptions.length === 0 ? (
                <span className="text-sm text-brand-subtle/80">{placeholder}</span>
              ) : (
                <>
                  {selectedOptions.slice(0, maxDisplayTags).map((opt) => (
                    <span
                      key={opt.value}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-surface border border-brand-border text-xs font-medium text-brand-dark"
                    >
                      <span className="truncate max-w-[120px]">{opt.label}</span>
                      {!disabled && (
                        <span
                          role="button"
                          tabIndex={-1}
                          aria-label={`Remove ${opt.label}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleItem(opt.value);
                          }}
                          className="text-brand-subtle hover:text-brand-danger"
                        >
                          <X className="w-3 h-3" />
                        </span>
                      )}
                    </span>
                  ))}
                  {selectedOptions.length > maxDisplayTags && (
                    <span className="text-xs font-semibold text-brand-primary px-1.5">
                      +{selectedOptions.length - maxDisplayTags} more
                    </span>
                  )}
                </>
              )}
            </div>

            <ChevronDown
              className={cn(
                'w-4 h-4 text-brand-subtle flex-shrink-0 transition-transform duration-150',
                isOpen && 'rotate-180'
              )}
            />
          </button>

          {isOpen && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-brand-border rounded-xl shadow-popover z-50 overflow-hidden animate-slide-up">
              <div className="p-2 border-b border-brand-border flex items-center gap-2 bg-brand-bg/50">
                <Search className="w-3.5 h-3.5 text-brand-subtle flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full text-xs bg-transparent text-brand-dark placeholder:text-brand-subtle focus:outline-none"
                />
                {value.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChange && onChange([])}
                    className="text-[11px] font-semibold text-brand-primary hover:underline flex-shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>

              <ul role="listbox" aria-multiselectable="true" className="max-h-52 overflow-y-auto p-1 space-y-0.5">
                {filtered.length === 0 ? (
                  <li className="px-3 py-4 text-center text-xs text-brand-muted">
                    No matching items
                  </li>
                ) : (
                  filtered.map((opt) => {
                    const checked = value.includes(opt.value);
                    return (
                      <li key={opt.value}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={checked}
                          onClick={() => toggleItem(opt.value)}
                          className={cn(
                            'w-full flex items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-left transition-colors hover:bg-brand-surface',
                            checked && 'bg-brand-primary/5 font-semibold text-brand-dark'
                          )}
                        >
                          <span
                            className={cn(
                              'w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors',
                              checked
                                ? 'bg-brand-primary border-brand-primary text-white'
                                : 'bg-white border-brand-border'
                            )}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="truncate">{opt.label}</span>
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
export default MultiSelect;
