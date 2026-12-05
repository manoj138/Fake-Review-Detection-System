import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { RatingStars } from './RatingStars';
import { RiskBadge } from './RiskBadge';
import { SentimentBadge } from './SentimentBadge';
import { RiskScoreGauge } from './RiskScoreGauge';
import { DetectionReasonList } from './DetectionReasonList';
import { formatDate } from '../../utils/formatDate';
import { CopyButton } from '../ui/CopyButton';
import { CheckCircle2, Flag, UserCheck, Sparkles } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export function ReviewDetailsModal({ review, isOpen, onClose, onUpdateStatus }) {
  const { showToast } = useToast();

  if (!review) return null;

  const handleAction = (newStatus, message) => {
    if (onUpdateStatus) {
      onUpdateStatus(review.id, newStatus);
    }
    showToast(message, newStatus === 'Suspicious' ? 'warning' : 'success');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Review Authenticity Audit"
      subtitle={`Review ID: ${review.id} • Submitted on ${formatDate(review.date)}`}
      maxWidth="max-w-3xl"
      footer={
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              icon={Flag}
              className="flex-1 sm:flex-initial"
              onClick={() => handleAction('Suspicious', `Flagged review ${review.id} for manual audit.`)}
            >
              Flag Suspicious
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={UserCheck}
              className="flex-1 sm:flex-initial"
              onClick={() => handleAction('Genuine', `Verified review ${review.id} as genuine.`)}
            >
              Mark Genuine
            </Button>
          </div>
          <Button variant="primary" size="sm" onClick={onClose} className="w-full sm:w-auto">
            Done
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="p-3.5 sm:p-4 bg-brand-bg rounded-xl border border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-subtle">
              {review.category || 'Product'}
            </span>
            <h4 className="text-sm font-semibold font-display text-brand-dark mt-0.5 line-clamp-1">
              {review.product}
            </h4>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1.5 text-xs text-brand-muted">
              <RatingStars rating={review.rating} size="sm" />
              <span className="font-semibold font-mono tabular-nums text-brand-dark">
                {review.rating}.0 / 5.0
              </span>
              <span>•</span>
              <span className="truncate">by {review.reviewer || 'Anonymous'}</span>
              {review.verified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-brand-success bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-brand-success" />
                  Verified Buyer
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <RiskBadge level={review.riskLevel} size="sm" />
            <SentimentBadge sentiment={review.sentiment} size="sm" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider">
              Review Content
            </span>
            <CopyButton textToCopy={review.snippet} label="Copy Review" size="xs" />
          </div>
          <div className="p-3.5 sm:p-4 rounded-xl bg-brand-card border border-brand-border text-xs sm:text-sm text-brand-dark leading-relaxed italic shadow-subtle">
            "{review.snippet}"
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-center p-4 sm:p-5 rounded-xl border border-brand-border bg-brand-bg">
          <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-brand-border pb-4 md:pb-0 md:pr-4">
            <RiskScoreGauge score={review.fakeProbability || 0} size={120} />
          </div>

          <div className="md:col-span-2 space-y-3 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-ai">
              <Sparkles className="w-4 h-4 text-brand-ai flex-shrink-0" />
              <span>AI Detection Signals & Reasoning</span>
            </div>
            <DetectionReasonList reasons={review.detectionReasons} />
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default ReviewDetailsModal;
