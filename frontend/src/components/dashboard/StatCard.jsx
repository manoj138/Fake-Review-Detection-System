import React from 'react';
import { Card } from '../ui/Card';
import { MetricDelta } from '../ui/MetricDelta';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Target,
} from 'lucide-react';
import { formatNumber } from '../../utils/formatNumber';
import { cn } from '../../utils/cn';

const ICON_MAP = {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Target,
};

export function StatCard({
  title,
  value,
  growth,
  isPositive = true,
  accent = 'primary',
  icon = 'FileText',
  comparisonLabel = 'vs. previous period',
}) {
  const IconComponent = ICON_MAP[icon] || FileText;

  const accentStyles = {
    primary: 'bg-blue-50 text-brand-primary border-blue-200',
    success: 'bg-emerald-50 text-brand-success border-emerald-200',
    danger: 'bg-red-50 text-brand-danger border-red-200',
    ai: 'bg-teal-50 text-brand-ai border-teal-200',
  };

  const currentAccent = accentStyles[accent] || accentStyles.primary;
  const displayValue = typeof value === 'number' ? formatNumber(value) : value;

  return (
    <Card hover className="p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider block">
            {title}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-display tabular-nums text-brand-dark tracking-tight mt-1.5">
            {displayValue}
          </h3>
        </div>

        <div className={cn('p-2.5 rounded-xl border flex-shrink-0', currentAccent)}>
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-brand-borderLight">
        <MetricDelta
          value={growth}
          isPositive={isPositive}
          comparisonLabel={comparisonLabel}
          size="sm"
        />
      </div>
    </Card>
  );
}
export default StatCard;
