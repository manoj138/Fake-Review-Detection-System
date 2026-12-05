import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { FormField } from './FormField';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function FileUpload({
  id,
  label,
  files = [],
  onChange,
  accept,
  multiple = false,
  maxSizeMB = 10,
  helperText,
  error: externalError,
  success,
  required = false,
  optional = false,
  disabled = false,
  className = '',
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [internalError, setInternalError] = useState('');
  const inputRef = useRef(null);

  const error = externalError || internalError;
  const fileList = Array.isArray(files) ? files : files ? [files] : [];

  const processFiles = (incoming) => {
    setInternalError('');
    const maxBytes = maxSizeMB * 1024 * 1024;
    const valid = [];

    for (const file of Array.from(incoming)) {
      if (file.size > maxBytes) {
        setInternalError(`"${file.name}" exceeds the ${maxSizeMB} MB size limit.`);
        continue;
      }
      valid.push(file);
    }

    if (valid.length === 0) return;

    if (multiple) {
      onChange && onChange([...fileList, ...valid]);
    } else {
      onChange && onChange(valid[0]);
    }
  };

  const handleRemove = (index) => {
    if (!onChange) return;
    if (multiple) {
      onChange(fileList.filter((_, i) => i !== index));
    } else {
      onChange(null);
    }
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
        <div className="space-y-2.5">
          <div
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-describedby={describedBy}
            onClick={() => !disabled && inputRef.current?.click()}
            onKeyDown={(e) => {
              if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (!disabled) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (!disabled && e.dataTransfer.files?.length) {
                processFiles(e.dataTransfer.files);
              }
            }}
            className={cn(
              'rounded-xl border-2 border-dashed p-5 text-center transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30',
              disabled
                ? 'bg-brand-surface border-brand-border opacity-60 cursor-not-allowed'
                : isDragging
                ? 'border-brand-primary bg-brand-primary/5'
                : error
                ? 'border-brand-danger/60 bg-brand-dangerLight/15 hover:border-brand-danger cursor-pointer'
                : 'border-brand-border bg-white hover:border-brand-primary/60 hover:bg-brand-bg/50 cursor-pointer'
            )}
          >
            <input
              ref={inputRef}
              id={fieldId}
              type="file"
              accept={accept}
              multiple={multiple}
              disabled={disabled}
              className="sr-only"
              onChange={(e) => {
                if (e.target.files?.length) processFiles(e.target.files);
                e.target.value = '';
              }}
            />

            <div className="w-10 h-10 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center mx-auto mb-2.5 text-brand-primary">
              <UploadCloud className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-brand-dark">
              Drop {multiple ? 'files' : 'a file'} here or{' '}
              <span className="text-brand-primary underline underline-offset-2">browse</span>
            </p>
            <p className="text-[11px] text-brand-muted mt-1">
              {accept ? `Accepted: ${accept}` : 'Any standard format'} • Max {maxSizeMB} MB
            </p>
          </div>

          {fileList.length > 0 && (
            <ul className="space-y-1.5">
              {fileList.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-brand-bg border border-brand-border text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-brand-primary flex-shrink-0" />
                    <span className="font-medium text-brand-dark truncate">{file.name}</span>
                    {file.size !== undefined && (
                      <span className="text-[11px] font-mono text-brand-subtle flex-shrink-0">
                        {formatBytes(file.size)}
                      </span>
                    )}
                  </div>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={() => handleRemove(idx)}
                      aria-label={`Remove ${file.name}`}
                      className="p-1 rounded text-brand-subtle hover:text-brand-danger transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </FormField>
  );
}
export default FileUpload;
