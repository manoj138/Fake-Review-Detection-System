import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

export function Select({
  id,
  name,
  label,
  value,
  onChange,
  options = [],
  placeholder,
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  size = 'md',
  className = '',
  selectClassName = '',
  ...props
}) {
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
        <div className="relative">
          <select
            id={fieldId}
            name={name}
            value={value}
            disabled={disabled}
            required={required}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onChange={(e) => onChange && onChange(e.target.value)}
            className={cn(
              'w-full appearance-none border pr-8 transition-all duration-150 focus:outline-none',
              CONTROL_SIZE_CLASSES[size],
              getControlStateClasses({ error, success, disabled }),
              !disabled && 'cursor-pointer',
              selectClassName
            )}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((opt) => {
              const val = typeof opt === 'object' ? opt.value : opt;
              const lbl = typeof opt === 'object' ? opt.label : opt;
              const optDisabled = typeof opt === 'object' ? Boolean(opt.disabled) : false;
              return (
                <option key={val} value={val} disabled={optDisabled}>
                  {lbl}
                </option>
              );
            })}
          </select>
          <ChevronDown className="w-4 h-4 text-brand-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      )}
    </FormField>
  );
}
export default Select;
