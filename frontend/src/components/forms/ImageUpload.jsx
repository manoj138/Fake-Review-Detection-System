import React, { useState, useRef, useEffect } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { cn } from '../../utils/cn';
import { FormField } from './FormField';

export function ImageUpload({
  id,
  label,
  value = null,
  onChange,
  accept = 'image/png,image/jpeg,image/webp',
  maxSizeMB = 5,
  shape = 'rounded',
  helperText,
  error: externalError,
  success,
  required = false,
  optional = false,
  disabled = false,
  className = '',
}) {
  const [previewUrl, setPreviewUrl] = useState(typeof value === 'string' ? value : '');
  const [isDragging, setIsDragging] = useState(false);
  const [internalError, setInternalError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (typeof value === 'string') {
      setPreviewUrl(value);
      return;
    }
    if (value instanceof File) {
      const objectUrl = URL.createObjectURL(value);
      setPreviewUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
    setPreviewUrl('');
  }, [value]);

  const error = externalError || internalError;

  const handleFile = (file) => {
    if (!file) return;
    setInternalError('');
    if (!file.type.startsWith('image/')) {
      setInternalError('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setInternalError(`Image must be smaller than ${maxSizeMB} MB.`);
      return;
    }
    onChange && onChange(file);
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
      {({ fieldId, describedBy }) => (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (!disabled && e.dataTransfer.files?.[0]) {
              handleFile(e.dataTransfer.files[0]);
            }
          }}
          className={cn(
            'flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border-2 border-dashed transition-all',
            disabled
              ? 'bg-brand-surface border-brand-border opacity-60'
              : isDragging
              ? 'border-brand-primary bg-brand-primary/5'
              : error
              ? 'border-brand-danger/60 bg-brand-dangerLight/15'
              : 'border-brand-border bg-white hover:border-brand-primary/60'
          )}
        >
          <input
            ref={inputRef}
            id={fieldId}
            type="file"
            accept={accept}
            disabled={disabled}
            aria-describedby={describedBy}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFile(e.target.files[0]);
              e.target.value = '';
            }}
          />

          <div
            className={cn(
              'w-16 h-16 flex-shrink-0 border border-brand-border bg-brand-surface flex items-center justify-center overflow-hidden',
              shape === 'circle' ? 'rounded-full' : 'rounded-xl'
            )}
          >
            {previewUrl ? (
              <img src={previewUrl} alt="Uploaded preview" className="w-full h-full object-cover" />
            ) : (
              <ImagePlus className="w-6 h-6 text-brand-subtle" />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-brand-dark">
              {previewUrl ? 'Replace uploaded image' : 'Drag & drop an image or browse'}
            </p>
            <p className="text-[11px] text-brand-muted">
              PNG, JPG, WEBP up to {maxSizeMB} MB
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
              <button
                type="button"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-brand-border bg-white text-xs font-medium text-brand-dark hover:bg-brand-surface transition-colors disabled:opacity-50"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{previewUrl ? 'Change' : 'Choose Image'}</span>
              </button>
              {previewUrl && !disabled && (
                <button
                  type="button"
                  onClick={() => onChange && onChange(null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-brand-danger hover:bg-brand-dangerLight/40 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </FormField>
  );
}
export default ImageUpload;
