import React from 'react';
import { cn } from '../../utils/cn';
import { FormField, getControlStateClasses } from './FormField';

export function Textarea({
  id,
  name,
  label,
  value = '',
  onChange,
  rows = 4,
  placeholder,
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  maxLength,
  showCount = false,
  resize = 'none',
  className = '',
  textareaClassName = '',
  ...props
}) {
  const resizeClasses = {
    none: 'resize-none',
    y: 'resize-y',
    both: 'resize',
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
        <div className="space-y-1">
          <textarea
            id={fieldId}
            name={name}
            rows={rows}
            value={value}
            maxLength={maxLength}
            disabled={disabled}
            required={required}
            placeholder={placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onChange={onChange}
            className={cn(
              'w-full p-3.5 text-sm border rounded-lg transition-all duration-150 placeholder:text-brand-subtle/75 focus:outline-none leading-relaxed',
              resizeClasses[resize] || 'resize-none',
              getControlStateClasses({ error, success, disabled }),
              textareaClassName
            )}
            {...props}
          />
          {showCount && (
            <div className="flex justify-end">
              <span className="text-[11px] font-mono tabular-nums text-brand-subtle">
                {value?.length || 0}
                {maxLength ? ` / ${maxLength}` : ' chars'}
              </span>
            </div>
          )}
        </div>
      )}
    </FormField>
  );
}
export default Textarea;
