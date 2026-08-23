import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { ThreeDKneeViewer } from '../three/ThreeDKneeViewer';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  Crosshair,
  Sliders,
  RotateCcw,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Activity,
  Box,
  Eye
} from 'lucide-react';

export const VirtualImplantFittingView: React.FC = () => {
  const { activeCase, selectedCandidate, setCurrentView } = useKneeCare();

  if (!activeCase) return null;

  const { patient, measurements, implantCandidates } = activeCase;
  const currentCandidate = selectedCandidate || implantCandidates[0];

  // Interactive surgical fitting parameters
  const [scale, setScale] = useState<number>(100); // percentage
  const [varusValgus, setVarusValgus] = useState<number>(0.0); // degrees
  const [rotationIntExt, setRotationIntExt] = useState<number>(0.0); // degrees
  const [flexionExtension, setFlexionExtension] = useState<number>(0.0); // degrees
  const [apOffset, setApOffset] = useState<number>(0.0); // mm
  const [mlOffset, setMlOffset] = useState<number>(0.0); // mm
  const [colorHeatmap, setColorHeatmap] = useState<boolean>(true);

  // Dynamic calculated Overhang & Fit Score
  const currentMLDelta = (
    currentCandidate.femoralWidthDelta +
    (mlOffset > 0 ? mlOffset : -mlOffset) +
    (scale - 100) * 0.05
  ).toFixed(1);

  const calculatedFitScore = Math.max(
    65,
    Math.min(
      99,
      Math.round(
        currentCandidate.matchScore -
          Math.abs(Number(currentMLDelta) * 4) -
          Math.abs(varusValgus * 1.5) -
          Math.abs(rotationIntExt * 1.2)
      )
    )
  );

  const handleResetParameters = () => {
    setScale(100);
    setVarusValgus(0.0);
    setRotationIntExt(0.0);
    setFlexionExtension(0.0);
    setApOffset(0.0);
    setMlOffset(0.0);
  };

  return (
    <div id="virtual-implant-fitting-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
            <Crosshair className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Virtual Implant Fitting & Overhang Analysis
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold border border-blue-200">
                Sub-Millimeter Templating
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Simulate patient-specific surgical alignment, bone cut resection planes, and contact fit heatmaps.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentView('doctor-review')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Proceed to Doctor Review</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Layout: 3D Stage (Left 7 cols) + Live Fitting Controls (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 3D WebGL Fitting Viewer */}
        <div className="lg:col-span-7 space-y-4">
          <ThreeDKneeViewer
            showImplant={true}
            implantSystem={currentCandidate.implant.systemName}
            implantSize={currentCandidate.implant.size}
            heightClass="h-[520px]"
          />
        </div>

        {/* Right: Surgical Alignment & Resection Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            {/* Top Score Banner */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Simulated Contact Fit Score
                </span>
                <span className="text-2xl font-mono font-black text-blue-700">
                  {calculatedFitScore}%
                </span>
              </div>
              <button
                id="btn-reset-fitting-sliders"
                onClick={handleResetParameters}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sliders</span>
              </button>
            </div>

            {/* Overhang Telemetry Indicator */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700">Medial/Lateral Overhang:</span>
                <span
                  className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                    Math.abs(Number(currentMLDelta)) <= 1.0
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {currentMLDelta} mm ({Math.abs(Number(currentMLDelta)) <= 1.0 ? 'Acceptable' : 'Attention'})
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-500">
                <span>Anterior-Posterior Offset:</span>
                <span className="font-mono font-semibold text-slate-700">{apOffset.toFixed(1)} mm</span>
              </div>
            </div>

            {/* Interactive Sliders */}
            <div className="space-y-4 text-xs">
              {/* Scale Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Implant Sizing Scale</span>
                  <span className="font-mono font-bold text-blue-600">{scale}%</span>
                </div>
                <input
                  type="range"
                  min={90}
                  max={110}
                  step={1}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>90% (Under-sized)</span>
                  <span>100% (Nominal)</span>
                  <span>110% (Over-sized)</span>
                </div>
              </div>

              {/* Varus / Valgus Tilt */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Varus / Valgus Tilt</span>
                  <span className="font-mono font-bold text-blue-600">
                    {varusValgus > 0 ? `+${varusValgus}° Valgus` : varusValgus < 0 ? `${varusValgus}° Varus` : `0.0° Neutral`}
                  </span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={0.5}
                  value={varusValgus}
                  onChange={(e) => setVarusValgus(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Internal / External Rotation */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Internal / External Rotation</span>
                  <span className="font-mono font-bold text-blue-600">
                    {rotationIntExt > 0 ? `+${rotationIntExt}° Ext` : rotationIntExt < 0 ? `${rotationIntExt}° Int` : `0.0° Neutral`}
                  </span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={0.5}
                  value={rotationIntExt}
                  onChange={(e) => setRotationIntExt(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* ML Shift */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Medial-Lateral Shift</span>
                  <span className="font-mono font-bold text-blue-600">
                    {mlOffset > 0 ? `+${mlOffset} mm Lateral` : mlOffset < 0 ? `${mlOffset} mm Medial` : `0.0 mm Center`}
                  </span>
                </div>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.2}
                  value={mlOffset}
                  onChange={(e) => setMlOffset(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Ready for Surgical Dossier */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Virtual template aligned</span>
              <button
                id="btn-lock-virtual-plan"
                onClick={() => setCurrentView('doctor-review')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-200" />
                <span>Confirm Alignment Plan</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
