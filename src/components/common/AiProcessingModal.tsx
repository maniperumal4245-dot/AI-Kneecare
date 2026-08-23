import React from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  CheckCircle2,
  Loader2,
  Circle,
  Activity,
  Cpu,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const AiProcessingModal: React.FC = () => {
  const { isProcessing, processingStepIndex, processingStages, setCurrentView } = useKneeCare();

  if (!isProcessing) return null;

  const totalSteps = processingStages.length;
  const progressPercent = Math.round(((processingStepIndex + 1) / totalSteps) * 100);

  return (
    <div
      id="ai-processing-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in"
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl max-w-xl w-full p-6 sm:p-8 text-white space-y-6 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Activity className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <span>AI Pipeline Execution</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-400/30">
                  U-Net v2.4
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Segmenting anatomical landmarks & computing patient-specific fit
              </p>
            </div>
          </div>
          <span className="text-sm font-mono font-bold text-cyan-400">{progressPercent}%</span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>Stage {processingStepIndex + 1} of {totalSteps}</span>
            <span>Est. remaining: ~{Math.max(0, (totalSteps - processingStepIndex) * 0.5).toFixed(1)}s</span>
          </div>
        </div>

        {/* Animated Stages List */}
        <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800 space-y-2.5 max-h-64 overflow-y-auto">
          {processingStages.map((stage, idx) => {
            const isCompleted = idx < processingStepIndex;
            const isCurrent = idx === processingStepIndex;

            return (
              <div
                key={stage.id}
                className={`flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                  isCurrent
                    ? 'bg-blue-950/70 border border-cyan-500/40 text-cyan-200'
                    : isCompleted
                    ? 'text-slate-300'
                    : 'text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                  <span className={isCurrent ? 'font-semibold' : ''}>{stage.label}</span>
                </div>

                <span className="font-mono text-[10px] uppercase">
                  {isCompleted ? 'Done' : isCurrent ? 'Active' : 'Queued'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Pipeline Telemetry Footer */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>GPU Tensor Cluster: Online</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>DICOM Anonymization Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
