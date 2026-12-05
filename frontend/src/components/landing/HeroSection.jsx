import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';
import { Button } from '../ui/Button';

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-xs font-semibold text-brand-ai mb-6">
          <Activity className="w-3.5 h-3.5" />
          <span>Forensic Review Intelligence & Bot Containment</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-brand-dark leading-[1.12] mb-6">
          Detect Fake Reviews. <br />
          <span className="text-brand-primary">Safeguard Brand Trust.</span>
        </h1>

        <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-8 max-w-2xl mx-auto">
          ReviewGuard empowers e-commerce leaders, trust & safety teams, and product managers to uncover synthetic bot surges, duplicate clusters, and paid review sabotage in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link to="/register">
            <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
              Start Free Trial
            </Button>
          </Link>
          <a href="#demo">
            <Button variant="secondary" size="lg">
              Test Live Analyzer
            </Button>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-brand-muted">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
            Instant heuristic audit
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums">
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
            94.6% Accuracy benchmark
          </span>
        </div>
      </div>

      {/* Telemetry Case Preview */}
      <div className="mt-14 max-w-4xl mx-auto bg-brand-card rounded-2xl border border-brand-border shadow-card p-4 sm:p-6">
        <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono text-brand-muted">reviewguard-neural-auditor v1.0</span>
          </div>
          <span className="font-semibold font-mono text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
            Live Inference
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-brand-bg border border-brand-border">
            <span className="text-brand-subtle font-semibold uppercase text-[10px] tracking-wider">
              Sample Customer Review
            </span>
            <p className="italic font-normal text-brand-dark mt-2 leading-relaxed">
              "BEST PRODUCT EVER!! BUY NOW BUY NOW!! AMAZING QUALITY WOW WOW WOW!!"
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-50/70 border border-red-200 flex flex-col justify-between">
            <div>
              <span className="text-red-700 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> High Risk Detected
              </span>
              <p className="text-xl font-bold font-display tabular-nums text-brand-danger mt-1">
                92% Fake Probability
              </p>
            </div>
            <p className="text-[11px] text-red-900 mt-2 leading-snug">
              Triggered: All-Caps Shouting, Tripled Punctuation, Bot Phrase Duplication.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-col justify-between">
            <div>
              <span className="text-teal-800 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Automated Action
              </span>
              <p className="text-sm font-bold font-display text-teal-950 mt-1">
                Quarantined for Moderation
              </p>
            </div>
            <Link
              to="/login"
              className="text-xs text-brand-primary font-semibold hover:underline mt-2 inline-flex items-center gap-1"
            >
              <span>View full case details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default HeroSection;
