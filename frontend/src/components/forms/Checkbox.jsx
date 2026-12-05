import React, { useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ValidationMessage, HelperText } from './FormField';

export function Checkbox({
  id,
  name,
  checked = false,
  onChange,
  label,
  description,
  helperText,
  error,
  disabled = false,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const msgId = error ? `${fieldId}-error` : helperText ? `${fieldId}-helper` : undefined;

  return (
    <div className={cn('space-y-1', className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          'inline-flex items-start gap-2.5 select-none group',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
        )}
      >
        <div className="relative flex items-center justify-center mt-0.5 flex-shrink-0">
          <input
            id={fieldId}
            name={name}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={msgId}
            onChange={(e) => onChange && onChange(e.target.checked, e)}
            className="peer sr-only"
            {...props}
          />
          <span
            className={cn(
              'w-4 h-4 rounded border flex items-center justify-center transition-all duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/30 peer-focus-visible:ring-offset-1',
              checked
                ? 'bg-brand-primary border-brand-primary text-white'
                : error
                ? 'bg-white border-brand-danger'
                : 'bg-white border-slate-300 group-hover:border-brand-primary/70'
            )}
          >
            {checked && <Check className="w-3 h-3 stroke-[2.75]" />}
          </span>
        </div>

        {(label || description) && (
          <span className="flex flex-col text-xs leading-snug">
            {label && <span className="font-medium text-brand-dark">{label}</span>}
            {description && <span className="text-brand-muted mt-0.5">{description}</span>}
          </span>
        )}
      </label>

      {error ? (
        <ValidationMessage id={msgId} error={error} className="pl-6" />
      ) : (
        helperText && <HelperText id={msgId} className="pl-6">{helperText}</HelperText>
      )}
    </div>
  );
}
export default Checkbox;
