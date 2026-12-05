import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { SuspiciousReviewRow } from './SuspiciousReviewRow';
import { ReviewDetailsModal } from '../reviews/ReviewDetailsModal';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export function RecentSuspiciousReviews({ reviews = [], onUpdateStatus, className = '' }) {
  const [selectedReview, setSelectedReview] = useState(null);

  const suspiciousList = reviews
    .filter((r) => r.status === 'Suspicious' || r.riskLevel === 'Critical' || r.riskLevel === 'High')
    .slice(0, 5);

  return (
    <Card className={cn('p-5', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-base font-semibold font-display text-brand-dark">
              Recent Suspicious Reviews
            </h4>
            <Badge variant="danger" size="sm">
              Needs Review
            </Badge>
          </div>
          <p className="text-xs text-brand-muted mt-0.5">
            Flagged by automated NLP and duplicate heuristic models
          </p>
        </div>

        <Link
          to="/reviews"
          className="text-xs font-semibold text-brand-primary hover:underline inline-flex items-center gap-1"
        >
          <span>View All Reviews</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[620px] text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-brand-border bg-brand-bg text-brand-muted uppercase font-semibold tracking-wider text-[11px]">
              <th className="py-2.5 px-3">Review Snippet</th>
              <th className="py-2.5 px-3">Product</th>
              <th className="py-2.5 px-3">Rating</th>
              <th className="py-2.5 px-3">Risk Score</th>
              <th className="py-2.5 px-3">Detection Reason</th>
              <th className="py-2.5 px-3">Date</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {suspiciousList.map((review) => (
              <SuspiciousReviewRow
                key={review.id}
                review={review}
                onInspect={setSelectedReview}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ReviewDetailsModal
        review={selectedReview}
        isOpen={!!selectedReview}
        onClose={() => setSelectedReview(null)}
        onUpdateStatus={onUpdateStatus}
      />
    </Card>
  );
}

export default RecentSuspiciousReviews;
