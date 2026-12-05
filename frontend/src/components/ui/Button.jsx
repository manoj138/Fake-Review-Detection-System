import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer active:scale-[0.99]';

  const sizeStyles = {
    sm: 'text-xs h-8 px-3 gap-1.5',
    md: 'text-xs sm:text-sm h-9 px-3.5 gap-2',
    lg: 'text-sm h-11 px-5 gap-2',
  };

  const variantStyles = {
    primary:
      'bg-brand-primary text-white hover:bg-brand-primaryHover focus-visible:ring-brand-primary shadow-subtle',
    secondary:
      'bg-white text-brand-dark border border-brand-border hover:bg-brand-surface hover:border-slate-300 focus-visible:ring-slate-400 shadow-subtle',
    outline:
      'border border-brand-primary/40 text-brand-primary bg-white hover:bg-brand-primary/5 hover:border-brand-primary focus-visible:ring-brand-primary',
    ghost:
      'text-brand-muted hover:text-brand-dark hover:bg-brand-surface focus-visible:ring-slate-300',
    danger:
      'bg-brand-danger text-white hover:bg-red-700 focus-visible:ring-brand-danger shadow-subtle',
    ai:
      'bg-brand-ai text-white hover:bg-brand-aiHover focus-visible:ring-brand-ai shadow-subtle',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
      ) : (
        Icon && iconPosition === 'left' && <Icon className="w-4 h-4 flex-shrink-0" />
      )}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 flex-shrink-0" />
      )}
    </button>
  );
}
export default Button;
