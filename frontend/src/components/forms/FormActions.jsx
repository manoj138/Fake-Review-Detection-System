import React from 'react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export function FormActions({
  submitLabel = 'Save Changes',
  cancelLabel = 'Cancel',
  onCancel,
  onSubmit,
  submitType = 'submit',
  submitVariant = 'primary',
  submitIcon,
  loading = false,
  disabled = false,
  align = 'right',
  className = '',
  children,
}) {
  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div
      className={cn(
        'flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5',
        alignClasses[align] || alignClasses.right,
        className
      )}
    >
      {children}
      {onCancel && (
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={loading}
          onClick={onCancel}
        >
          {cancelLabel}
        </Button>
      )}
      <Button
        type={submitType}
        variant={submitVariant}
        size="md"
        icon={submitIcon}
        loading={loading}
        disabled={disabled}
        onClick={onSubmit}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
export default FormActions;
