import React, { useId } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Shared style tokens for form controls across the global form system.
 */
export const CONTROL_SIZE_CLASSES = {
  sm: 'h-9 px-3 text-xs rounded-lg',
  md: 'h-10 px-3.5 text-sm rounded-lg',
  lg: 'h-11 px-4 text-sm rounded-xl',
};

export function getControlStateClasses({ error, success, disabled }) {
  if (disabled) {
    return 'bg-brand-surface text-brand-subtle border-brand-border cursor-not-allowed opacity-75';
  }
  if (error) {
    return 'bg-white border-brand-danger text-brand-dark focus:border-brand-danger focus:ring-2 focus:ring-brand-danger/15';
  }
  if (success) {
    return 'bg-white border-brand-success text-brand-dark focus:border-brand-success focus:ring-2 focus:ring-brand-success/15';
  }
  return 'bg-white border-brand-border text-brand-dark hover:border-slate-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15';
}

export function FormLabel({
  htmlFor,
  children,
  required = false,
  optional = false,
  className = '',
}) {
  if (!children) return null;
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        'flex items-center justify-between gap-2 text-xs font-semibold text-brand-dark tracking-tight',
        className
      )}
    >
      <span>
        {children}
        {required && (
          <span className="text-brand-danger ml-1" aria-hidden="true">
            *
          </span>
        )}
      </span>
      {optional && !required && (
        <span className="text-[11px] font-normal text-brand-subtle">Optional</span>
      )}
    </label>
  );
}

export function HelperText({ id, children, className = '' }) {
  if (!children) return null;
  return (
    <p id={id} className={cn('text-[11px] text-brand-muted leading-snug', className)}>
      {children}
    </p>
  );
}

export function ValidationMessage({ id, error, success, className = '' }) {
  if (!error && !success) return null;

  if (error) {
    return (
      <p
        id={id}
        role="alert"
        className={cn(
          'text-[11px] font-medium text-brand-danger flex items-center gap-1.5 leading-snug',
          className
        )}
      >
        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
        <span>{error}</span>
      </p>
    );
  }

  return (
    <p
      id={id}
      className={cn(
        'text-[11px] font-medium text-brand-success flex items-center gap-1.5 leading-snug',
        className
      )}
    >
      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
      <span>{success}</span>
    </p>
  );
}

export function FormField({
  id: providedId,
  label,
  required = false,
  optional = false,
  helperText,
  error,
  success,
  className = '',
  children,
}) {
  const generatedId = useId();
  const fieldId = providedId || generatedId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const messageId = error || success ? `${fieldId}-message` : undefined;
  const describedBy = [helperId, messageId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <FormLabel htmlFor={fieldId} required={required} optional={optional}>
          {label}
        </FormLabel>
      )}
      {typeof children === 'function'
        ? children({ fieldId, describedBy, hasError: Boolean(error), hasSuccess: Boolean(success) })
        : children}
      {error || success ? (
        <ValidationMessage id={messageId} error={error} success={success} />
      ) : (
        <HelperText id={helperId}>{helperText}</HelperText>
      )}
    </div>
  );
}
