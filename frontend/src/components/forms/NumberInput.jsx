import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

export function NumberInput({
  id,
  name,
  label,
  value = '',
  onChange,
  min,
  max,
  step = 1,
  placeholder = '0',
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  showSteppers = true,
  size = 'md',
  className = '',
  ...props
}) {
  const numericVal = value === '' || value === null || value === undefined ? '' : Number(value);

  const emitValue = (nextVal) => {
    if (!onChange) return;
    let clamped = nextVal;
    if (min !== undefined && clamped < min) clamped = min;
    if (max !== undefined && clamped > max) clamped = max;
    onChange(clamped);
  };

  const handleStep = (delta) => {
    const base = typeof numericVal === 'number' && !Number.isNaN(numericVal) ? numericVal : min ?? 0;
    emitValue(Number((base + delta).toFixed(6)));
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
        <div className="relative flex items-center">
          <input
            id={fieldId}
            name={name}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            required={required}
            placeholder={placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onChange={(e) => {
              const raw = e.target.value;
              if (onChange) {
                onChange(raw === '' ? '' : Number(raw));
              }
            }}
            className={cn(
              'w-full border font-mono tabular-nums transition-all duration-150 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
              CONTROL_SIZE_CLASSES[size],
              getControlStateClasses({ error, success, disabled }),
              showSteppers && 'pr-16'
            )}
            {...props}
          />

          {showSteppers && (
            <div className="absolute right-1.5 flex items-center gap-0.5">
              <button
                type="button"
                disabled={disabled || (min !== undefined && numericVal !== '' && numericVal <= min)}
                onClick={() => handleStep(-step)}
                aria-label="Decrease value"
                className="w-7 h-7 flex items-center justify-center rounded-md text-brand-muted hover:text-brand-dark hover:bg-brand-surface disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={disabled || (max !== undefined && numericVal !== '' && numericVal >= max)}
                onClick={() => handleStep(step)}
                aria-label="Increase value"
                className="w-7 h-7 flex items-center justify-center rounded-md text-brand-muted hover:text-brand-dark hover:bg-brand-surface disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </FormField>
  );
}
export default NumberInput;
