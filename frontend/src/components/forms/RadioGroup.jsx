import React, { useId } from 'react';
import { cn } from '../../utils/cn';
import { FormLabel, HelperText, ValidationMessage } from './FormField';

export function Radio({
  id,
  name,
  value,
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  variant = 'default',
  className = '',
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;

  return (
    <label
      htmlFor={fieldId}
      className={cn(
        'flex items-start gap-2.5 select-none transition-all',
        variant === 'card' &&
          cn(
            'p-3 rounded-xl border',
            checked
              ? 'border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary/20'
              : 'border-brand-border bg-white hover:border-slate-300'
          ),
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <div className="relative flex items-center justify-center mt-0.5 flex-shrink-0">
        <input
          id={fieldId}
          name={name}
          type="radio"
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => onChange && onChange(value)}
          className="peer sr-only"
        />
        <span
          className={cn(
            'w-4 h-4 rounded-full border flex items-center justify-center transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/30 peer-focus-visible:ring-offset-1',
            checked ? 'border-brand-primary bg-white' : 'border-slate-300 bg-white'
          )}
        >
          {checked && <span className="w-2 h-2 rounded-full bg-brand-primary" />}
        </span>
      </div>

      <div className="flex flex-col text-xs leading-snug">
        <span className="font-medium text-brand-dark">{label}</span>
        {description && <span className="text-brand-muted mt-0.5">{description}</span>}
      </div>
    </label>
  );
}

export function RadioGroup({
  name,
  label,
  value,
  onChange,
  options = [],
  orientation = 'vertical',
  variant = 'default',
  required = false,
  helperText,
  error,
  disabled = false,
  className = '',
}) {
  const generatedName = useId();
  const groupName = name || generatedName;

  return (
    <fieldset className={cn('space-y-2', className)}>
      {label && (
        <legend className="mb-1">
          <FormLabel required={required}>{label}</FormLabel>
        </legend>
      )}

      <div
        role="radiogroup"
        className={cn(
          orientation === 'horizontal'
            ? 'flex flex-wrap items-center gap-4'
            : 'flex flex-col gap-2'
        )}
      >
        {options.map((opt) => {
          const item = typeof opt === 'object' ? opt : { value: opt, label: String(opt) };
          return (
            <Radio
              key={item.value}
              name={groupName}
              value={item.value}
              label={item.label}
              description={item.description}
              checked={value === item.value}
              disabled={disabled || item.disabled}
              variant={variant}
              onChange={onChange}
            />
          );
        })}
      </div>

      {error ? <ValidationMessage error={error} /> : <HelperText>{helperText}</HelperText>}
    </fieldset>
  );
}
export default RadioGroup;
