import React from 'react';
import { cn } from '../../utils/cn';

export function IconButton({
  icon: Icon,
  variant = 'ghost',
  size = 'md',
  className = '',
  onClick,
  title,
  ariaLabel,
  disabled = false,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const sizeStyles = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const variantStyles = {
    ghost: 'text-brand-muted hover:text-brand-dark hover:bg-brand-surface focus-visible:ring-slate-300',
    secondary:
      'bg-white border border-brand-border text-brand-dark hover:bg-brand-surface focus-visible:ring-slate-300 shadow-subtle',
    primary:
      'bg-brand-primary text-white hover:bg-brand-primaryHover focus-visible:ring-brand-primary',
    danger: 'text-brand-danger hover:bg-brand-dangerLight/50 focus-visible:ring-brand-danger',
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={ariaLabel || title}
      disabled={disabled}
      onClick={onClick}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      <Icon className={iconSizes[size]} />
    </button>
  );
}
export default IconButton;
