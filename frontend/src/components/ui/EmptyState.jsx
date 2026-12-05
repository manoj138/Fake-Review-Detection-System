import React from 'react';
import { Search } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../utils/cn';

export function EmptyState({
  icon: Icon = Search,
  title = 'No records found',
  description = 'Try adjusting your search criteria or resetting filters.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-10 sm:p-12 text-center bg-brand-card rounded-xl border border-brand-border shadow-subtle',
        className
      )}
    >
      <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center text-brand-subtle mb-3 border border-brand-border">
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="text-sm font-semibold text-brand-dark font-display">{title}</h4>
      <p className="text-xs text-brand-muted max-w-sm mt-1 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
export default EmptyState;
