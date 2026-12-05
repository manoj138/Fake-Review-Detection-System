import React from 'react';
import { Loader2, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

export function TextInput({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  placeholder,
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  loading = false,
  clearable = false,
  onClear,
  leftIcon: LeftIcon,
  rightElement,
  size = 'md',
  className = '',
  inputClassName = '',
  ...props
}) {
  const showClear = clearable && value && !disabled && !loading;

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
          {LeftIcon && (
            <LeftIcon
              className={cn(
                'absolute left-3 pointer-events-none transition-colors',
                size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
                hasError ? 'text-brand-danger' : 'text-brand-subtle'
              )}
            />
          )}

          <input
            id={fieldId}
            name={name}
            type={type}
            value={value}
            disabled={disabled || loading}
            required={required}
            onChange={onChange}
            placeholder={placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            className={cn(
              'w-full border transition-all duration-150 placeholder:text-brand-subtle/75 focus:outline-none',
              CONTROL_SIZE_CLASSES[size],
              getControlStateClasses({ error, success, disabled: disabled || loading }),
              LeftIcon && (size === 'sm' ? 'pl-8' : 'pl-9'),
              (loading || showClear || rightElement) && 'pr-9',
              inputClassName
            )}
            {...props}
          />

          {loading && (
            <Loader2 className="w-4 h-4 text-brand-primary animate-spin absolute right-3 pointer-events-none" />
          )}

          {!loading && showClear && (
            <button
              type="button"
              onClick={() => {
                if (onClear) onClear();
                else if (onChange) onChange({ target: { value: '', name } });
              }}
              aria-label="Clear input"
              className="absolute right-2.5 p-0.5 rounded text-brand-subtle hover:text-brand-dark transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {!loading && !showClear && rightElement && (
            <div className="absolute right-2.5 flex items-center">{rightElement}</div>
          )}
        </div>
      )}
    </FormField>
  );
}
export default TextInput;
