import React from 'react';
import { cn } from '../../utils/cn';

export function Badge({
  children,
  variant = 'secondary',
  size = 'md',
  dot = false,
  className = '',
  icon: Icon,
}) {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-0.5 gap-1.5',
  };

  const variantStyles = {
    primary: 'bg-blue-50 text-blue-700 border-blue-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    danger: 'bg-red-50 text-red-700 border-red-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    critical: 'bg-red-100 text-red-800 border-red-300 font-semibold',
    secondary: 'bg-brand-surface text-brand-muted border-brand-border',
    ai: 'bg-teal-50 text-teal-700 border-teal-200',
    info: 'bg-sky-50 text-sky-700 border-sky-200',
  };

  const dotColors = {
    primary: 'bg-blue-600',
    success: 'bg-emerald-600',
    danger: 'bg-red-600',
    warning: 'bg-amber-600',
    critical: 'bg-red-700',
    secondary: 'bg-slate-400',
    ai: 'bg-teal-600',
    info: 'bg-sky-600',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border leading-tight',
        sizeStyles[size],
        variantStyles[variant] || variantStyles.secondary,
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant] || 'bg-current')} />
      )}
      {Icon && <Icon className="w-3.5 h-3.5 flex-shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
export default Badge;
