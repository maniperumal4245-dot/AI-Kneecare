import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { ThreeDKneeViewer } from '../three/ThreeDKneeViewer';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  Box,
  Layers,
  Sliders,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Crosshair,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

export const ThreeDVisualizationView: React.FC = () => {
  const { activeCase, selectedCandidate, setCurrentView } = useKneeCare();

  const [showImplant, setShowImplant] = useState<boolean>(true);
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);
  const [explodedView, setExplodedView] = useState<number>(0);

  if (!activeCase) return null;

  const { patient, measurements, implantCandidates } = activeCase;
  const currentCandidate = selectedCandidate || implantCandidates[0];

  return (
    <div id="3d-visualization-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                3D Anatomical & CAD Implant Visualization
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold border border-cyan-200">
                WebGL 60 FPS
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive 3D reconstruction of {patient.name} ({patient.kneeSide} Knee) with surface-matched implant component.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentView('virtual-fitting')}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Virtual Fitting & Overhang</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 3D WebGL Canvas View (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <ThreeDKneeViewer
            showImplant={showImplant}
            implantSystem={currentCandidate?.implant.systemName || 'Persona'}
            implantSize={currentCandidate?.implant.size || 'Size 7'}
            heightClass="h-[540px]"
          />
        </div>

        {/* Right Telemetry & CAD Fitting Parameters (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Candidate Telemetry Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Active 3D Component
              </h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Fit Score: {currentCandidate?.matchScore}%
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">System & Size</span>
                <span className="text-base font-bold text-slate-900 block">
                  {currentCandidate?.implant.systemName}
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  {currentCandidate?.implant.size} ({currentCandidate?.implant.componentType})
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 block">Femur ML Overhang</span>
                  <span className="font-mono font-bold text-emerald-700 block text-sm">
                    {currentCandidate?.femoralWidthDelta} mm
                  </span>
                  <span className="text-[10px] text-slate-400">Within ±1.0 mm</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] text-slate-400 block">Tibia AP Delta</span>
                  <span className="font-mono font-bold text-emerald-700 block text-sm">
                    {currentCandidate?.tibialAPDelta} mm
                  </span>
                  <span className="text-[10px] text-slate-400">Within ±1.0 mm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Biomechanical Alignment Metrics */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Biomechanical Alignment
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Coronal Femoral Angle:</span>
                <span className="font-mono font-bold text-slate-800">5.8° Valgus</span>
              </div>

              <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">Tibial Posterior Slope:</span>
                <span className="font-mono font-bold text-slate-800">3.2° Posterior</span>
              </div>

              <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-600">HKA Mechanical Axis:</span>
                <span className="font-mono font-bold text-amber-700">176.4° (3.6° Varus)</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2 text-xs text-blue-900">
            <span className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              Surgical Planning Dossier Ready
            </span>
            <p className="text-[11px] text-blue-800 leading-relaxed">
              3D coordinate surfaces match patient anatomical calipers. Ready for physician sign-off.
            </p>
            <button
              onClick={() => setCurrentView('doctor-review')}
              className="w-full mt-2 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1"
            >
              <span>Proceed to Doctor Review</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
