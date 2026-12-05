import React from 'react';
import { cn } from '../../utils/cn';

export function Tabs({ tabs = [], activeTab, onChange, variant = 'line', className = '' }) {
  if (variant === 'pills') {
    return (
      <div className={cn('overflow-x-auto scrollbar-none pb-1', className)}>
        <div
          role="tablist"
          className="inline-flex p-1 bg-brand-surface rounded-xl space-x-1 border border-brand-border whitespace-nowrap"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3.5 py-1.5 min-h-[34px] text-xs font-medium rounded-lg transition-all duration-150 flex-shrink-0 cursor-pointer',
                  isActive
                    ? 'bg-white text-brand-dark shadow-subtle font-semibold'
                    : 'text-brand-muted hover:text-brand-dark'
                )}
              >
                {tab.icon && <tab.icon className="w-3.5 h-3.5 flex-shrink-0" />}
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.2 rounded-full font-semibold tabular-nums',
                      isActive
                        ? 'bg-blue-50 text-brand-primary'
                        : 'bg-slate-200 text-brand-muted'
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto scrollbar-none border-b border-brand-border', className)}>
      <div role="tablist" className="flex space-x-6 whitespace-nowrap min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={cn(
                'pb-3 min-h-[40px] text-xs sm:text-sm font-medium transition-colors relative flex items-center gap-2 flex-shrink-0 cursor-pointer',
                isActive
                  ? 'text-brand-primary font-semibold'
                  : 'text-brand-muted hover:text-brand-dark'
              )}
            >
              {tab.icon && <tab.icon className="w-4 h-4 flex-shrink-0" />}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={cn(
                    'text-[10px] sm:text-xs px-2 py-0.5 rounded-full tabular-nums',
                    isActive
                      ? 'bg-blue-50 text-brand-primary font-bold'
                      : 'bg-brand-surface text-brand-muted'
                  )}
                >
                  {tab.count}
                </span>
              )}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
export default Tabs;
