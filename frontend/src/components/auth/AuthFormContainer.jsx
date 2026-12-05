import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { cn } from '../../utils/cn';

export function AuthFormContainer({
  title,
  subtitle,
  children,
  className = '',
}) {
  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      {/* Mobile Branding */}
      <div className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center shadow-subtle">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold font-display text-xl text-brand-dark">ReviewGuard</span>
          <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-teal-50 text-brand-ai border border-teal-200">
            AI
          </span>
        </Link>
      </div>

      {/* Form Header */}
      <div className="mb-6 text-center sm:text-left">
        <h2 className="text-2xl font-bold font-display tracking-tight text-brand-dark">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Form Body */}
      <div className="bg-brand-card p-5 sm:p-8 rounded-2xl border border-brand-border shadow-card">
        {children}
      </div>
    </div>
  );
}
export default AuthFormContainer;
