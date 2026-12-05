import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '../../utils/cn';

export function ConfirmationDialog({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onClose,
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth="max-w-md"
      footer={
        <div className="flex items-center justify-end gap-2.5 w-full">
          <Button variant="secondary" size="sm" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            size="sm"
            loading={loading}
            onClick={() => onConfirm && onConfirm()}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="flex items-start gap-3.5 py-1">
        <div
          className={cn(
            'p-2.5 rounded-xl flex-shrink-0 border',
            variant === 'danger'
              ? 'bg-red-50 text-brand-danger border-red-200'
              : 'bg-blue-50 text-brand-primary border-blue-200'
          )}
        >
          {variant === 'danger' ? (
            <AlertTriangle className="w-5 h-5" />
          ) : (
            <Info className="w-5 h-5" />
          )}
        </div>
        <div className="text-xs sm:text-sm text-brand-muted leading-relaxed pt-0.5">
          {message}
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmationDialog;
