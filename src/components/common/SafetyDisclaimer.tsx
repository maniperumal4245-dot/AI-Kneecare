import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

interface SafetyDisclaimerProps {
  variant?: 'banner' | 'compact' | 'warning';
  customText?: string;
}

export const SafetyDisclaimer: React.FC<SafetyDisclaimerProps> = ({
  variant = 'compact',
  customText
}) => {
  const defaultText =
    customText ||
    'AI-KneeCare provides quantitative decision-support and research analysis. All segmentations, measurements, and candidate implant rankings require professional clinical review and surgical verification.';

  if (variant === 'compact') {
    return (
      <div
        id="safety-disclaimer-compact"
        className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200/80 rounded-lg text-xs text-slate-600"
      >
        <Info className="w-4 h-4 text-blue-600 shrink-0" />
        <span className="leading-normal">{defaultText}</span>
      </div>
    );
  }

  if (variant === 'warning') {
    return (
      <div
        id="safety-disclaimer-warning"
        className="flex items-start gap-2.5 p-3.5 bg-amber-50/80 border border-amber-200 rounded-lg text-xs text-amber-900"
      >
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold block mb-0.5">Clinical Decision-Support Notice:</strong>
          <span className="leading-relaxed">{defaultText}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      id="safety-disclaimer-banner"
      className="p-3.5 bg-gradient-to-r from-slate-900 to-slate-800 text-slate-200 rounded-xl border border-slate-700/60 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
          <ShieldAlert className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="space-y-0.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Regulated Prototype Notice
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">{defaultText}</p>
        </div>
      </div>
    </div>
  );
};
