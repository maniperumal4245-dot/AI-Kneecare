import React, { useState, useRef, useEffect } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sun,
  Contrast as ContrastIcon,
  Layers,
  Eye,
  EyeOff,
  Crosshair,
  Maximize2,
  Grid,
  Info,
  Sliders,
  CheckCircle2,
  Sparkles,
  Move
} from 'lucide-react';
import { ConfidenceCircular } from '../common/ConfidenceCircular';

interface MedicalImageViewerProps {
  initialTab?: 'original' | 'segmentation' | 'measurements' | 'overlay';
  allowMeasurementEdit?: boolean;
  onMeasurementsChange?: (newMeasurements: any) => void;
  heightClass?: string;
}

export const MedicalImageViewer: React.FC<MedicalImageViewerProps> = ({
  initialTab = 'overlay',
  allowMeasurementEdit = true,
  onMeasurementsChange,
  heightClass = 'h-[460px] md:h-[540px]'
}) => {
  const { activeCase, updateMeasurements } = useKneeCare();

  const [activeTab, setActiveTab] = useState<'original' | 'segmentation' | 'measurements' | 'overlay'>(initialTab);
  
  // Imaging adjustments
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(115);
  const [showCrosshairs, setShowCrosshairs] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);

  // Layer toggles
  const [showFemurLayer, setShowFemurLayer] = useState<boolean>(true);
  const [showTibiaLayer, setShowTibiaLayer] = useState<boolean>(true);
  const [showMeniscusLayer, setShowMeniscusLayer] = useState<boolean>(true);
  const [layerOpacity, setLayerOpacity] = useState<number>(65);

  // Interactive Caliper adjustments (offsets for demo editing)
  const [isEditingCalipers, setIsEditingCalipers] = useState<boolean>(false);
  const [femurWidthDelta, setFemurWidthDelta] = useState<number>(0);
  const [tibiaWidthDelta, setTibiaWidthDelta] = useState<number>(0);
  const [meniscusThicknessDelta, setMeniscusThicknessDelta] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);

  const measurements = activeCase?.measurements || {
    femoralWidth: 68.4,
    femoralAP: 61.2,
    tibialWidth: 73.9,
    tibialAP: 48.6,
    meniscusAnteriorThickness: 3.8,
    meniscusMiddleThickness: 2.1,
    meniscusPosteriorThickness: 1.4,
    meniscusAverageThickness: 2.43,
    medialJointSpaceWidth: 2.1,
    lateralJointSpaceWidth: 5.6
  };

  const segmentation = activeCase?.segmentation || {
    femurConfidence: 0.97,
    tibiaConfidence: 0.96,
    medialMeniscusConfidence: 0.89,
    lateralMeniscusConfidence: 0.92,
    overallConfidence: 0.94
  };

  // Pan interaction
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(115);
    setShowCrosshairs(false);
    setShowGrid(false);
    setShowHeatmap(false);
  };

  const handleApplyCaliperEdits = () => {
    const updated = {
      ...measurements,
      femoralWidth: Number((measurements.femoralWidth + femurWidthDelta).toFixed(1)),
      tibialWidth: Number((measurements.tibialWidth + tibiaWidthDelta).toFixed(1)),
      meniscusAverageThickness: Number(
        (measurements.meniscusAverageThickness + meniscusThicknessDelta).toFixed(2)
      )
    };
    updateMeasurements(updated);
    setIsEditingCalipers(false);
  };

  const currentFemurWidth = (measurements.femoralWidth + femurWidthDelta).toFixed(1);
  const currentTibiaWidth = (measurements.tibialWidth + tibiaWidthDelta).toFixed(1);
  const currentMeniscusThickness = (measurements.meniscusAverageThickness + meniscusThicknessDelta).toFixed(2);

  return (
    <div
      id="medical-image-viewer-container"
      className="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col text-slate-200 select-none"
    >
      {/* Top Controls Toolbar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Viewer Tabs */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          {(
            [
              { id: 'original', label: 'Original Scan' },
              { id: 'segmentation', label: 'AI Segmentation' },
              { id: 'measurements', label: 'Measurements' },
              { id: 'overlay', label: 'All Overlays' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              id={`viewer-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-xs font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* DICOM Inspection Tools */}
        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 p-0.5">
            <button
              onClick={() => setZoom((z) => Math.min(3.5, z + 0.25))}
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-md cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono font-semibold px-1 text-cyan-400">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.25))}
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-md cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setShowCrosshairs(!showCrosshairs)}
            className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 cursor-pointer ${
              showCrosshairs
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Anatomical Crosshairs"
          >
            <Crosshair className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 cursor-pointer ${
              showGrid
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle 10mm Reference Grid"
          >
            <Grid className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetView}
            className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {allowMeasurementEdit && (
            <button
              id="btn-toggle-caliper-edit"
              onClick={() => setIsEditingCalipers(!isEditingCalipers)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                isEditingCalipers
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{isEditingCalipers ? 'Editing Calipers' : 'Edit Calipers'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Image Stage & Layers */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`relative w-full ${heightClass} bg-slate-950 overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing`}
      >
        {/* DICOM Canvas Layer Container with Zoom & Pan */}
        <div
          className="relative transition-transform duration-75 origin-center select-none"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            filter: `brightness(${brightness}%) contrast(${contrast}%)`
          }}
        >
          {/* Base Medical Knee Image Graphic (High quality anatomical SVG + radiological rendering) */}
          <div className="relative w-[480px] h-[520px] bg-slate-950 rounded-xl overflow-hidden shadow-2xl border border-slate-800">
            {/* Realistic Coronal Knee MRI Scan Simulation */}
            <svg
              className="w-full h-full"
              viewBox="0 0 480 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Bone gradient textures */}
                <radialGradient id="femurGrad" cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#8E9EAB" />
                  <stop offset="60%" stopColor="#4A5664" />
                  <stop offset="100%" stopColor="#1E242B" />
                </radialGradient>
                <radialGradient id="tibiaGrad" cx="50%" cy="70%" r="70%">
                  <stop offset="0%" stopColor="#8E9EAB" />
                  <stop offset="60%" stopColor="#4A5664" />
                  <stop offset="100%" stopColor="#1E242B" />
                </radialGradient>
                <linearGradient id="cartilageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#818CF8" stopOpacity="0.8" />
                </linearGradient>
                <pattern id="medicalGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="0.5" strokeOpacity="0.4" />
                </pattern>
              </defs>

              {/* Background Soft Tissue Noise / MRI Signal */}
              <rect width="480" height="520" fill="#070D18" />
              <ellipse cx="240" cy="260" rx="200" ry="240" fill="#0F172A" fillOpacity="0.7" />
              <ellipse cx="240" cy="260" rx="170" ry="210" fill="#1E293B" fillOpacity="0.4" />

              {/* Grid overlay if toggled */}
              {showGrid && <rect width="480" height="520" fill="url(#medicalGrid)" />}

              {/* 1. DISTAL FEMUR BONE CONTOUR */}
              <g id="femur-bone-layer">
                {/* Femoral Shaft & Epicondyles */}
                <path
                  d="M170,10 L170,110 C170,140 100,165 105,215 C110,245 155,255 195,245 C220,238 235,230 240,230 C245,230 260,238 285,245 C325,255 370,245 375,215 C380,165 310,140 310,110 L310,10 Z"
                  fill="url(#femurGrad)"
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
                {/* Medial Femoral Condyle (Left side in radiographic view) */}
                <path
                  d="M105,215 C110,250 160,260 205,250 C220,246 230,235 240,235 C250,235 260,246 275,250 C320,260 370,250 375,215"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                />
                {/* Cortical Bone Interior Texture */}
                <ellipse cx="160" cy="225" rx="35" ry="20" fill="#2D3748" fillOpacity="0.6" />
                <ellipse cx="320" cy="225" rx="35" ry="20" fill="#2D3748" fillOpacity="0.6" />
              </g>

              {/* 2. PROXIMAL TIBIA & FIBULA BONE CONTOUR */}
              <g id="tibia-bone-layer">
                {/* Tibial Plateau & Shaft */}
                <path
                  d="M110,285 C110,270 230,268 240,278 C250,268 370,270 370,285 C370,315 305,335 300,410 L300,515 L180,515 L180,410 C175,335 110,315 110,285 Z"
                  fill="url(#tibiaGrad)"
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
                {/* Intercondylar Eminence (Tibial spines) */}
                <path
                  d="M225,274 L235,264 L245,264 L255,274"
                  fill="#94A3B8"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
                {/* Fibular Head (Lateral side) */}
                <path
                  d="M375,320 C390,325 395,355 385,385 C375,410 365,420 360,420 L355,340 Z"
                  fill="#334155"
                  stroke="#64748B"
                  strokeWidth="1.2"
                />
              </g>

              {/* 3. MENISCUS & CARTILAGE REGIONS (Anatomical Ground Truth) */}
              {/* Medial Meniscus (Triangular wedge - reduced thickness in OA) */}
              <path
                d="M112,260 L145,262 L132,274 Z"
                fill="#F59E0B"
                fillOpacity="0.85"
                stroke="#D97706"
                strokeWidth="1"
              />
              {/* Lateral Meniscus (Intact Wedge) */}
              <path
                d="M368,260 L330,262 L346,276 Z"
                fill="#8B5CF6"
                fillOpacity="0.85"
                stroke="#7C3AED"
                strokeWidth="1"
              />

              {/* 4. AI SEGMENTATION OVERLAYS (Shown when segmentation or overlay tab active) */}
              {(activeTab === 'segmentation' || activeTab === 'overlay') && (
                <g id="ai-segmentation-masks" style={{ opacity: layerOpacity / 100 }}>
                  {/* Femur Mask (Cyan outline + fill) */}
                  {showFemurLayer && (
                    <path
                      d="M168,10 L168,110 C168,142 98,168 103,218 C108,248 153,258 193,248 C218,240 233,232 238,232 C243,232 258,240 283,248 C323,258 368,248 373,218 C378,168 308,142 308,110 L308,10 Z"
                      fill="#06B6D4"
                      fillOpacity="0.32"
                      stroke="#06B6D4"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />
                  )}

                  {/* Tibia Mask (Green / Teal outline + fill) */}
                  {showTibiaLayer && (
                    <path
                      d="M108,283 C108,268 228,266 238,276 C248,266 368,268 368,283 C368,313 303,333 298,408 L298,515 L182,515 L182,408 C177,333 112,313 108,283 Z"
                      fill="#10B981"
                      fillOpacity="0.30"
                      stroke="#10B981"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />
                  )}

                  {/* Medial Meniscus Mask (Amber outline) */}
                  {showMeniscusLayer && (
                    <path
                      d="M110,258 L148,260 L130,276 Z"
                      fill="#F59E0B"
                      fillOpacity="0.6"
                      stroke="#F59E0B"
                      strokeWidth="2"
                    />
                  )}

                  {/* Lateral Meniscus Mask (Purple outline) */}
                  {showMeniscusLayer && (
                    <path
                      d="M370,258 L328,260 L348,278 Z"
                      fill="#A855F7"
                      fillOpacity="0.6"
                      stroke="#A855F7"
                      strokeWidth="2"
                    />
                  )}
                </g>
              )}

              {/* 5. MEASUREMENT CALIPER LINES & ANNOTATIONS */}
              {(activeTab === 'measurements' || activeTab === 'overlay') && (
                <g id="ai-measurement-calipers">
                  {/* Femoral Width Measurement Line (Condylar ML Axis) */}
                  <g id="caliper-femoral-width">
                    <line x1="105" y1="215" x2="375" y2="215" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
                    {/* Caliper Endpoints */}
                    <circle cx="105" cy="215" r="4.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
                    <circle cx="375" cy="215" r="4.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
                    {/* Caliper Measurement Badge */}
                    <rect x="185" y="195" width="110" height="20" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
                    <text x="240" y="209" fill="#38BDF8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      FW: {currentFemurWidth} mm
                    </text>
                  </g>

                  {/* Tibial Width Measurement Line */}
                  <g id="caliper-tibial-width">
                    <line x1="110" y1="285" x2="370" y2="285" stroke="#34D399" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="110" cy="285" r="4.5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                    <circle cx="370" cy="285" r="4.5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                    <rect x="185" y="293" width="110" height="20" rx="4" fill="#0F172A" stroke="#34D399" strokeWidth="1.2" />
                    <text x="240" y="307" fill="#34D399" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      TW: {currentTibiaWidth} mm
                    </text>
                  </g>

                  {/* Medial Joint Space & Meniscus Caliper */}
                  <g id="caliper-medial-joint-space">
                    <line x1="130" y1="250" x2="130" y2="272" stroke="#F59E0B" strokeWidth="2" />
                    <circle cx="130" cy="250" r="3.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
                    <circle cx="130" cy="272" r="3.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
                    <rect x="40" y="252" width="80" height="18" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="1" />
                    <text x="80" y="265" fill="#FBBF24" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      MM: {currentMeniscusThickness}mm
                    </text>
                  </g>

                  {/* Lateral Joint Space Caliper */}
                  <g id="caliper-lateral-joint-space">
                    <line x1="350" y1="250" x2="350" y2="274" stroke="#A855F7" strokeWidth="2" />
                    <circle cx="350" cy="250" r="3.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1" />
                    <circle cx="350" cy="274" r="3.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1" />
                    <rect x="360" y="254" width="75" height="18" rx="3" fill="#0F172A" stroke="#A855F7" strokeWidth="1" />
                    <text x="397" y="267" fill="#C084FC" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      JS: {measurements.lateralJointSpaceWidth}mm
                    </text>
                  </g>
                </g>
              )}

              {/* Crosshair guidelines if enabled */}
              {showCrosshairs && (
                <g id="anatomical-crosshairs" stroke="#38BDF8" strokeWidth="0.75" strokeDasharray="5 5" opacity="0.6">
                  <line x1="240" y1="0" x2="240" y2="520" />
                  <line x1="0" y1="260" x2="480" y2="260" />
                </g>
              )}
            </svg>

            {/* Anatomical Orientation Markers */}
            <div className="absolute top-3 left-3 px-2 py-1 bg-slate-900/80 border border-slate-700/60 rounded text-[10px] font-mono text-cyan-300">
              MEDIAL (M)
            </div>
            <div className="absolute top-3 right-3 px-2 py-1 bg-slate-900/80 border border-slate-700/60 rounded text-[10px] font-mono text-cyan-300">
              LATERAL (L)
            </div>
            <div className="absolute bottom-3 left-3 px-2 py-1 bg-slate-900/80 border border-slate-700/60 rounded text-[10px] font-mono text-slate-400">
              {activeCase?.patient.kneeSide.toUpperCase()} KNEE CORONAL
            </div>
            <div className="absolute bottom-3 right-3 px-2 py-1 bg-slate-900/80 border border-slate-700/60 rounded text-[10px] font-mono text-slate-400">
              0.5 mm ISOTROPIC
            </div>
          </div>
        </div>

        {/* Floating Layer Controls Panel (Right Side) */}
        {(activeTab === 'segmentation' || activeTab === 'overlay') && (
          <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 space-y-2.5 max-w-[190px] text-xs shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="font-bold text-white text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                AI Layers
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">{layerOpacity}%</span>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Femur (97%)
                </span>
                <input
                  type="checkbox"
                  checked={showFemurLayer}
                  onChange={(e) => setShowFemurLayer(e.target.checked)}
                  className="rounded text-cyan-500 focus:ring-0 bg-slate-800"
                />
              </label>

              <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  Tibia (96%)
                </span>
                <input
                  type="checkbox"
                  checked={showTibiaLayer}
                  onChange={(e) => setShowTibiaLayer(e.target.checked)}
                  className="rounded text-emerald-500 focus:ring-0 bg-slate-800"
                />
              </label>

              <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Meniscus (89%)
                </span>
                <input
                  type="checkbox"
                  checked={showMeniscusLayer}
                  onChange={(e) => setShowMeniscusLayer(e.target.checked)}
                  className="rounded text-amber-500 focus:ring-0 bg-slate-800"
                />
              </label>
            </div>

            <div className="pt-1.5 border-t border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400">Mask Opacity</span>
              <input
                type="range"
                min="20"
                max="100"
                value={layerOpacity}
                onChange={(e) => setLayerOpacity(Number(e.target.value))}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </div>
        )}

        {/* Floating Caliper Adjuster Slider (When editing active) */}
        {isEditingCalipers && (
          <div
            id="caliper-editing-dock"
            className="absolute bottom-3 left-3 right-3 bg-slate-900/95 backdrop-blur-md border border-amber-500/40 rounded-xl p-3 shadow-2xl space-y-2 animate-in slide-in-from-bottom-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-200">
                  Doctor Caliper Fine-Tuning (Human-in-the-Loop)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setFemurWidthDelta(0);
                    setTibiaWidthDelta(0);
                    setMeniscusThicknessDelta(0);
                  }}
                  className="text-[11px] text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded bg-slate-800"
                >
                  Reset Offsets
                </button>
                <button
                  id="btn-save-caliper-adjustments"
                  onClick={handleApplyCaliperEdits}
                  className="text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1 rounded-lg flex items-center gap-1 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Apply & Recalculate Fit</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs pt-1">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Femoral Width:</span>
                  <span className="font-mono text-cyan-300 font-bold">{currentFemurWidth} mm</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.1"
                  value={femurWidthDelta}
                  onChange={(e) => setFemurWidthDelta(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Tibial Width:</span>
                  <span className="font-mono text-emerald-300 font-bold">{currentTibiaWidth} mm</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.1"
                  value={tibiaWidthDelta}
                  onChange={(e) => setTibiaWidthDelta(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded accent-emerald-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Meniscus Thickness:</span>
                  <span className="font-mono text-amber-300 font-bold">{currentMeniscusThickness} mm</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.1"
                  value={meniscusThicknessDelta}
                  onChange={(e) => setMeniscusThicknessDelta(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Confidence & Feature Strip */}
      <div className="bg-slate-900/95 border-t border-slate-800 px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
        <div className="flex items-center gap-3">
          <ConfidenceCircular
            percentage={segmentation.femurConfidence}
            label="Femur Boundary"
            size={48}
            strokeWidth={5}
            color="#06B6D4"
          />
          <div>
            <p className="text-[11px] font-bold text-slate-300">Distal Femur</p>
            <p className="text-[10px] text-cyan-400 font-mono">97.2% Dice Coeff</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ConfidenceCircular
            percentage={segmentation.tibiaConfidence}
            label="Tibial Plateau"
            size={48}
            strokeWidth={5}
            color="#10B981"
          />
          <div>
            <p className="text-[11px] font-bold text-slate-300">Proximal Tibia</p>
            <p className="text-[10px] text-emerald-400 font-mono">96.4% Dice Coeff</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ConfidenceCircular
            percentage={segmentation.medialMeniscusConfidence}
            label="Medial Meniscus"
            size={48}
            strokeWidth={5}
            color="#F59E0B"
          />
          <div>
            <p className="text-[11px] font-bold text-slate-300">Medial Meniscus</p>
            <p className="text-[10px] text-amber-400 font-mono">89.1% Confidence</p>
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Overall Case Fit</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              High Diagnostic Quality
            </span>
          </div>
          <span className="text-base font-mono font-bold text-white">94%</span>
        </div>
      </div>
    </div>
  );
};
