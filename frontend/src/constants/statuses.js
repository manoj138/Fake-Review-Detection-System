export const RISK_LEVELS = {
  LOW: {
    label: 'Low Risk',
    color: '#059669',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-600',
    badgeVariant: 'success',
  },
  MEDIUM: {
    label: 'Medium Risk',
    color: '#D97706',
    bg: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-600',
    badgeVariant: 'warning',
  },
  HIGH: {
    label: 'High Risk',
    color: '#DC2626',
    bg: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-600',
    badgeVariant: 'danger',
  },
  CRITICAL: {
    label: 'Critical Risk',
    color: '#B91C1C',
    bg: 'bg-red-100 text-red-800 border-red-300 font-semibold',
    dot: 'bg-red-700',
    badgeVariant: 'critical',
  },
};

export const AUTHENTICITY_STATUS = {
  GENUINE: {
    label: 'Genuine',
    badgeVariant: 'success',
    color: '#059669',
  },
  SUSPICIOUS: {
    label: 'Suspicious',
    badgeVariant: 'danger',
    color: '#DC2626',
  },
  UNCERTAIN: {
    label: 'Uncertain',
    badgeVariant: 'warning',
    color: '#D97706',
  },
  PENDING: {
    label: 'Pending Review',
    badgeVariant: 'secondary',
    color: '#475569',
  },
};

export const SENTIMENT_TYPES = {
  POSITIVE: {
    label: 'Positive',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconColor: 'text-emerald-600',
  },
  NEUTRAL: {
    label: 'Neutral',
    bg: 'bg-brand-surface text-brand-muted border-brand-border',
    iconColor: 'text-brand-subtle',
  },
  NEGATIVE: {
    label: 'Negative',
    bg: 'bg-red-50 text-red-700 border-red-200',
    iconColor: 'text-brand-danger',
  },
};
