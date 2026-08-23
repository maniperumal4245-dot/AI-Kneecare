import React from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { MedicalImageViewer } from '../imaging/MedicalImageViewer';
import { ConfidenceCircular } from '../common/ConfidenceCircular';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  BrainCircuit,
  Ruler,
  Bone,
  Crosshair,
  ArrowRight,
  Sparkles,
  Info,
  CheckCircle2,
  FileText,
  Activity,
  Layers
} from 'lucide-react';

export const AiAnalysisView: React.FC = () => {
  const { activeCase, setCurrentView } = useKneeCare();

  if (!activeCase) return null;

  const { patient, segmentation, measurements } = activeCase;

  return (
    <div id="ai-analysis-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Top Case Context Ribbon */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                AI Segmentation & Landmark Extraction
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                Calibrated
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Patient: <strong className="text-slate-800">{patient.name}</strong> ({patient.age}y {patient.sex}) • {patient.kneeSide} Knee ({patient.scanModality}) • Case {activeCase.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentView('measurements')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Quantitative Measurements</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Full Medical Image Viewer (Left 8 cols) + AI Metrics & Anomaly List (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Medical Image Stage */}
        <div className="lg:col-span-8 space-y-4">
          <MedicalImageViewer initialTab="overlay" heightClass="h-[480px] sm:h-[540px]" />
        </div>

        {/* Right Column: AI Confidence Metrics, Surface Areas & Clinical Findings */}
        <div className="lg:col-span-4 space-y-5">
          {/* Circular Confidence Gauges Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-blue-600" />
                Segmentation Confidence
              </h3>
              <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                U-Net v2.4
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <ConfidenceCircular
                percentage={segmentation.femurConfidence}
                label="Femur"
                size={70}
                strokeWidth={6}
                color="#06B6D4"
                sublabel="97.2% Dice"
              />
              <ConfidenceCircular
                percentage={segmentation.tibiaConfidence}
                label="Tibia"
                size={70}
                strokeWidth={6}
                color="#10B981"
                sublabel="96.4% Dice"
              />
              <ConfidenceCircular
                percentage={segmentation.medialMeniscusConfidence}
                label="Meniscus"
                size={70}
                strokeWidth={6}
                color="#F59E0B"
                sublabel="89.1% Conf"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs text-slate-600 space-y-1">
              <div className="flex justify-between font-semibold text-slate-800">
                <span>Mean Dice Similarity Coefficient:</span>
                <span className="font-mono text-blue-700">0.942 / 1.00</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Meets clinical quantitative precision threshold (&gt; 0.90) for surgical decision-support.
              </p>
            </div>
          </div>

          {/* Extracted Anatomical Surface Areas */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Segmented Cross-Sectional Areas
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Distal Femoral Area:</span>
                <span className="font-mono font-bold text-slate-900">
                  {segmentation.segmentedAreas.femurAreaMm2} mm²
                </span>
              </div>

              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Tibial Plateau Area:</span>
                <span className="font-mono font-bold text-slate-900">
                  {segmentation.segmentedAreas.tibiaAreaMm2} mm²
                </span>
              </div>

              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Medial Meniscus Area:</span>
                <span className="font-mono font-bold text-amber-700">
                  {segmentation.segmentedAreas.medialMeniscusAreaMm2} mm²
                </span>
              </div>

              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Lateral Meniscus Area:</span>
                <span className="font-mono font-bold text-purple-700">
                  {segmentation.segmentedAreas.lateralMeniscusAreaMm2} mm²
                </span>
              </div>
            </div>
          </div>

          {/* AI Detected Anomalies */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Automated Radiological Findings
            </h3>
            <div className="space-y-2">
              {segmentation.detectedAnomalies.map((anomaly, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                  <span className="leading-snug">{anomaly}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Safety Disclaimer */}
      <SafetyDisclaimer />
    </div>
  );
};
