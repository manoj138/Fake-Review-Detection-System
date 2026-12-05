import React from 'react';
import { Zap } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SamplePresetPicker({
  samples = [],
  onSelectSample,
  label = 'Try Example Samples',
  className = '',
}) {
  if (!samples || samples.length === 0) return null;

  return (
    <div className={className}>
      {label && (
        <span className="block text-[11px] font-semibold text-brand-subtle uppercase tracking-wider mb-2">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-2">
        {samples.map((sample) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => onSelectSample && onSelectSample(sample)}
            className={cn(
              'group inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-brand-surface hover:bg-blue-50 hover:text-brand-primary border border-brand-border hover:border-blue-200 transition-colors cursor-pointer'
            )}
          >
            <Zap className="w-3.5 h-3.5 text-brand-subtle group-hover:text-brand-primary transition-colors" />
            <span>{sample.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default SamplePresetPicker;
