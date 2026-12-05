import React from 'react';
import { Shield, CheckCircle2, ShieldAlert, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AuthBrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-brand-sidebar text-white flex-col justify-between p-12 relative overflow-hidden select-none border-r border-brand-sidebarHover">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header Logo */}
      <Link to="/" className="flex items-center gap-3 z-10 w-fit group">
        <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center shadow-subtle ring-1 ring-white/15 group-hover:bg-brand-primaryHover transition-colors">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold font-display text-xl tracking-tight text-white">
            ReviewGuard
          </span>
          <span className="text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-brand-ai/20 text-teal-300 border border-brand-ai/30">
            AI Platform
          </span>
        </div>
      </Link>

      {/* Main Forensic Messaging */}
      <div className="my-auto py-12 z-10 max-w-lg">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-sidebarHover border border-slate-700/70 text-xs font-medium text-slate-300 mb-6">
          <Activity className="w-3.5 h-3.5 text-teal-400" />
          <span>Enterprise Review Intelligence</span>
        </div>

        <h1 className="text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-white leading-tight mb-4">
          Trust every review. <br />
          <span className="text-teal-300">Make smarter decisions.</span>
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed mb-8">
          ReviewGuard leverages automated multi-signal heuristics to identify synthetic bot surges, paid review syndicates, and competitor smear campaigns before they distort your brand reputation.
        </p>

        {/* Verification Telemetry Cards */}
        <div className="space-y-3">
          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-brand-sidebarHover/80 border border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-white">94.6% Accuracy Benchmark</p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Validated across 24,000+ e-commerce transactions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-brand-sidebarHover/80 border border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/25 flex items-center justify-center text-red-400 flex-shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-white">Continuous Bot Clustering</p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Real-time detection of copy-paste templates and velocity bursts
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Assurance */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-6 border-t border-slate-800 z-10">
        <span>&copy; {new Date().getFullYear()} ReviewGuard Technologies.</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          SOC2 & GDPR Compliant
        </span>
      </div>
    </div>
  );
}
export default AuthBrandPanel;
