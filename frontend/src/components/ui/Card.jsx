import React from 'react';
import { cn } from '../../utils/cn';

export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={cn(
        'bg-brand-card rounded-xl border border-brand-border shadow-subtle',
        hover && 'transition-all duration-150 hover:shadow-card hover:border-slate-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', title, subtitle, action }) {
  if (title || subtitle || action) {
    return (
      <div
        className={cn(
          'px-5 py-4 border-b border-brand-border flex items-start justify-between gap-4',
          className
        )}
      >
        <div className="min-w-0">
          {title && (
            <h3 className="text-sm sm:text-base font-semibold text-brand-dark font-display tracking-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs text-brand-muted mt-0.5 leading-snug">{subtitle}</p>
          )}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    );
  }
  return (
    <div className={cn('px-5 py-4 border-b border-brand-border', className)}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={cn('p-5', className)}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div
      className={cn(
        'px-5 py-3.5 border-t border-brand-border bg-brand-bg/70 rounded-b-xl',
        className
      )}
    >
      {children}
    </div>
  );
}
