import React from 'react';
import { Phone } from 'lucide-react';
import { cn } from '../../utils/cn';
import {
  FormField,
  CONTROL_SIZE_CLASSES,
  getControlStateClasses,
} from './FormField';

const DEFAULT_COUNTRY_CODES = [
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+91', label: 'IN +91' },
  { code: '+61', label: 'AU +61' },
  { code: '+49', label: 'DE +49' },
];

export function PhoneInput({
  id,
  name,
  label,
  value = '',
  onChange,
  countryCode = '+1',
  onCountryCodeChange,
  countryCodes = DEFAULT_COUNTRY_CODES,
  placeholder = '(555) 234-5678',
  helperText,
  error,
  success,
  required = false,
  optional = false,
  disabled = false,
  size = 'md',
  className = '',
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
        <div className="flex items-stretch">
          {onCountryCodeChange && (
            <select
              aria-label="Country calling code"
              disabled={disabled}
              value={countryCode}
              onChange={(e) => onCountryCodeChange(e.target.value)}
              className={cn(
                'border border-r-0 rounded-l-lg bg-brand-surface text-brand-dark font-medium px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-primary/15 focus:border-brand-primary transition-all',
                disabled ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer',
                hasError ? 'border-brand-danger' : 'border-brand-border'
              )}
            >
              {countryCodes.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          )}

          <div className="relative flex-1 flex items-center">
            <Phone className="w-4 h-4 text-brand-subtle absolute left-3 pointer-events-none" />
            <input
              id={fieldId}
              name={name}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={value}
              disabled={disabled}
              required={required}
              placeholder={placeholder}
              aria-invalid={hasError || undefined}
              aria-describedby={describedBy}
              onChange={onChange}
              className={cn(
                'w-full border pl-9 transition-all duration-150 placeholder:text-brand-subtle/75 focus:outline-none',
                CONTROL_SIZE_CLASSES[size],
                getControlStateClasses({ error, success, disabled }),
                onCountryCodeChange && 'rounded-l-none'
              )}
              {...props}
            />
          </div>
        </div>
      )}
    </FormField>
  );
}
export default PhoneInput;
