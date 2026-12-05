import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function parseISODate(str) {
  if (!str) return null;
  const parts = str.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function DatePicker({
  id,
  label,
  value = '',
  onChange,
  min,
  max,
  placeholder = 'Select date...',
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
  const parsedValue = parseISODate(value);
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => parsedValue || new Date());
  const containerRef = useRef(null);

  useEffect(() => {
    if (parsedValue) setViewDate(parsedValue);
  }, [value]);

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

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const isDateDisabled = (iso) => {
    if (min && iso < min) return true;
    if (max && iso > max) return true;
    return false;
  };

  const formattedDisplay = parsedValue
    ? parsedValue.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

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
            aria-haspopup="dialog"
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
            <span className="flex items-center gap-2 min-w-0">
              <CalendarIcon className="w-4 h-4 text-brand-subtle flex-shrink-0" />
              <span className={cn('truncate', !formattedDisplay && 'text-brand-subtle/80')}>
                {formattedDisplay || placeholder}
              </span>
            </span>

            {clearable && value && !disabled && (
              <span
                role="button"
                tabIndex={-1}
                aria-label="Clear date"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange && onChange('');
                }}
                className="p-0.5 rounded text-brand-subtle hover:text-brand-dark"
              >
                <X className="w-3.5 h-3.5" />
              </span>
            )}
          </button>

          {isOpen && (
            <div
              role="dialog"
              aria-label="Choose date"
              className="absolute left-0 mt-1.5 w-72 bg-white border border-brand-border rounded-xl shadow-popover p-3 z-50 animate-slide-up"
            >
              <div className="flex items-center justify-between mb-2.5">
                <button
                  type="button"
                  onClick={() => setViewDate(new Date(year, month - 1, 1))}
                  aria-label="Previous month"
                  className="p-1.5 rounded-lg text-brand-muted hover:text-brand-dark hover:bg-brand-surface transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-brand-dark font-display">
                  {MONTH_NAMES[month]} {year}
                </span>
                <button
                  type="button"
                  onClick={() => setViewDate(new Date(year, month + 1, 1))}
                  aria-label="Next month"
                  className="p-1.5 rounded-lg text-brand-muted hover:text-brand-dark hover:bg-brand-surface transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {DAY_LABELS.map((d) => (
                  <span key={d} className="text-[10px] font-semibold text-brand-subtle py-1">
                    {d}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOffset }).map((_, idx) => (
                  <span key={`empty-${idx}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const iso = toISODate(new Date(year, month, day));
                  const isSelected = iso === value;
                  const isToday = iso === toISODate(new Date());
                  const blocked = isDateDisabled(iso);

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={blocked}
                      onClick={() => {
                        onChange && onChange(iso);
                        setIsOpen(false);
                      }}
                      className={cn(
                        'h-8 rounded-lg text-xs font-medium tabular-nums transition-colors',
                        blocked
                          ? 'text-slate-300 cursor-not-allowed'
                          : isSelected
                          ? 'bg-brand-primary text-white font-semibold'
                          : isToday
                          ? 'bg-brand-primary/10 text-brand-primary font-semibold hover:bg-brand-primary/20'
                          : 'text-brand-dark hover:bg-brand-surface'
                      )}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </FormField>
  );
}
export default DatePicker;
