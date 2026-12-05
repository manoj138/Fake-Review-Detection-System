import React from 'react';
import { cn } from '../../utils/cn';

export function ProgressBar({
  value = 0,
  max = 100,
  color,
  variant = 'auto',
  height = 'md',
  label,
  valueLabel,
  showLabel = false,
  className = '',
}) {
  const percentage = Math.min(Math.max(Math.round((value / max) * 100), 0), 100);

  const heightStyles = {
    xs: 'h-1.5',
    sm: 'h-2',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  const getVariantBg = () => {
    if (color) return '';
    if (variant === 'success' || (variant === 'auto' && percentage < 30)) return 'bg-brand-success';
    if (variant === 'warning' || (variant === 'auto' && percentage < 70)) return 'bg-brand-warning';
    if (variant === 'danger' || (variant === 'auto' && percentage >= 70)) return 'bg-brand-danger';
    if (variant === 'primary') return 'bg-brand-primary';
    if (variant === 'ai') return 'bg-brand-ai';
    return 'bg-brand-success';
  };

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {showLabel && (label || valueLabel) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-brand-dark">{label}</span>}
          <span className="font-semibold font-mono tabular-nums text-brand-dark">
            {valueLabel || `${percentage}%`}
          </span>
        </div>
      )}

      <div className={cn('w-full bg-brand-surface rounded-full overflow-hidden', heightStyles[height])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500 ease-out', getVariantBg())}
          style={{
            width: `${percentage}%`,
            backgroundColor: color || undefined,
          }}
        />
      </div>
    </div>
  );
}
export default ProgressBar;
