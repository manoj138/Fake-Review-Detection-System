import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { AI_INSIGHTS } from '../../data/dashboardData';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export function AIInsightCard({ className = '' }) {
  return (
    <Card className={cn('p-5 border-teal-200/80 bg-brand-card', className)}>
      <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-teal-50 text-brand-ai border border-teal-200">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold font-display text-brand-dark">
              AI Intelligence
            </h4>
            <span className="text-[11px] text-brand-muted">
              Automated behavioral pattern detection
            </span>
          </div>
        </div>
        <Badge variant="ai" size="sm" dot>
          Live
        </Badge>
      </div>

      <div className="space-y-3">
        {AI_INSIGHTS.map((insight) => (
          <div
            key={insight.id}
            className="p-3 bg-brand-bg rounded-lg border border-brand-border text-xs flex items-start gap-3 hover:border-teal-300 transition-colors"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-ai mt-1.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-brand-dark">{insight.category}</span>
                <span className="text-[10px] font-medium font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200">
                  {insight.tag}
                </span>
              </div>
              <p className="text-brand-muted leading-relaxed">{insight.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between text-xs">
        <span className="text-brand-muted flex items-center gap-1.5 text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-success" />
          Heuristics updated 10m ago
        </span>
        <Link
          to="/analyzer"
          className="inline-flex items-center gap-1 text-brand-primary font-semibold hover:underline text-xs"
        >
          <span>Run Custom Audit</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Card>
  );
}
export default AIInsightCard;
