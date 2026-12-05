import React, { useId } from 'react';
import { cn } from '../../utils/cn';

export function Toggle({
  id,
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  className = '',
}) {
  const generatedId = useId();
  const controlId = id || generatedId;

  return (
    <label
      htmlFor={controlId}
      className={cn(
        'inline-flex items-start gap-3 select-none',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <div className="relative mt-0.5 flex-shrink-0">
        <input
          id={controlId}
          type="checkbox"
          role="switch"
          aria-checked={checked}
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange && onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div
          className={cn(
            'w-10 h-5.5 rounded-full transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/30 peer-focus-visible:ring-offset-1',
            checked ? 'bg-brand-primary' : 'bg-slate-300'
          )}
        />
        <div
          className={cn(
            'absolute top-0.5 left-0.5 bg-white w-4.5 h-4.5 rounded-full shadow-sm transition-transform duration-200 transform',
            checked ? 'translate-x-4.5' : 'translate-x-0'
          )}
        />
      </div>
      {(label || description) && (
        <div className="flex flex-col">
          {label && <span className="text-sm font-medium text-brand-dark">{label}</span>}
          {description && (
            <span className="text-xs text-brand-muted mt-0.5 leading-snug">{description}</span>
          )}
        </div>
      )}
    </label>
  );
}
export default Toggle;
