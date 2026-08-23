import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { OaIdentificationData, OaBiomarkerFeature } from '../../types';
import {
  KL_GRADE_STANDARDS,
  recalculateDynamicOaStaging,
  generateDefaultOaIdentification
} from '../../utils/oaIdentificationHelper';
import {
  Bone,
  CheckCircle2,
  Activity,
  Layers,
  Sparkles,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sliders,
  TrendingDown,
  Clock,
  ShieldCheck,
  Stethoscope,
  FileText,
  Copy,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Crosshair,
  Gauge,
  Flame,
  HelpCircle,
  RefreshCw,
  Edit3,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';

export const OaIdentificationWorkbench: React.FC = () => {
  const { activeCase, currentUser, updateOaIdentification, showNotification } = useKneeCare();

  if (!activeCase) return null;

  const { patient, measurements, oaAnalysis } = activeCase;

  // Active workbench sub-tab
  const [activeTab, setActiveTab] = useState<'scan-biomarkers' | 'kl-matrix' | 'progression' | 'surgical-triage'>('scan-biomarkers');

  // Selected Biomarker in Inspector
  const identification: OaIdentificationData = oaAnalysis.oaIdentification || generateDefaultOaIdentification(
    activeCase.id,
    patient.name,
    oaAnalysis.klGradeEquivalent,
    measurements.medialJointSpaceWidth,
    measurements.lateralJointSpaceWidth,
    measurements.meniscusAverageThickness
  );

  const [selectedBiomarkerId, setSelectedBiomarkerId] = useState<string>(identification.biomarkers[0]?.id || 'bm-jsn-med');
  
  // Overlay Toggles
  const [showJsnOverlay, setShowJsnOverlay] = useState<boolean>(true);
  const [showOsteophyteOverlay, setShowOsteophyteOverlay] = useState<boolean>(true);
  const [showSclerosisOverlay, setShowSclerosisOverlay] = useState<boolean>(true);
  const [showMeniscusOverlay, setShowMeniscusOverlay] = useState<boolean>(true);
  const [showCartilageHeatmap, setShowCartilageHeatmap] = useState<boolean>(true);
  const [scanContrast, setScanContrast] = useState<number>(100);
  const [scanBrightness, setScanBrightness] = useState<number>(100);
  const [isInverted, setIsInverted] = useState<boolean>(false);

  // Longitudinal Trajectory Metric
  const [trajectoryMetric, setTrajectoryMetric] = useState<'jsn' | 'pain' | 'cartilage'>('jsn');

  // Interactive KL Staging Playground State
  const [simMedialJsn, setSimMedialJsn] = useState<number>(measurements.medialJointSpaceWidth || 2.1);
  const [simLateralJsn, setSimLateralJsn] = useState<number>(measurements.lateralJointSpaceWidth || 5.6);
  const [simOsteophyteGrade, setSimOsteophyteGrade] = useState<number>(2);
  const [simSclerosisGrade, setSimSclerosisGrade] = useState<number>(2);
  const [simBoneDeformity, setSimBoneDeformity] = useState<boolean>(false);
  const [simMeniscusExtrusion, setSimMeniscusExtrusion] = useState<number>(3.4);

  // Clinician Sign-off Notes & Verification
  const [clinicianNotes, setClinicianNotes] = useState<string>(
    identification.clinicianValidation?.clinicianNotes ||
    'Confirmed medial compartment KL Grade 3 collapse. Lateral compartment intact. Proceeding with surgical planning.'
  );
  const [selectedAdjustedGrade, setSelectedAdjustedGrade] = useState<string>(
    identification.clinicianValidation?.adjustedKlGrade || identification.primaryKlGrade
  );
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Dynamic calculation from simulation playground
  const dynamicStagingResult = recalculateDynamicOaStaging({
    medialJsnMm: simMedialJsn,
    lateralJsnMm: simLateralJsn,
    osteophyteGrade: simOsteophyteGrade,
    sclerosisGrade: simSclerosisGrade,
    boneDeformity: simBoneDeformity,
    meniscusExtrusionMm: simMeniscusExtrusion
  });

  const selectedBiomarker = identification.biomarkers.find((b) => b.id === selectedBiomarkerId) || identification.biomarkers[0];

  const handleVerifyClinicianSignoff = async () => {
    await updateOaIdentification({
      primaryKlGrade: selectedAdjustedGrade as any,
      clinicianValidation: {
        isVerified: true,
        verifiedBy: currentUser.name,
        verifiedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        adjustedKlGrade: selectedAdjustedGrade,
        clinicianNotes
      }
    });
  };

  const handleCopyStructuredSummary = () => {
    const summary = `=== KNEECARE AI - OA IDENTIFICATION & STAGING REPORT ===
Patient: ${patient.name} (Age: ${patient.age} | Sex: ${patient.sex} | MRN: ${patient.mrn})
Affected Knee: ${patient.kneeSide} Knee | Scan Modality: ${patient.scanModality}
Radiographic Staging: ${identification.primaryKlGrade} (${identification.compartmentalPhenotype})
AI Diagnostic Confidence: ${(identification.klConfidence * 100).toFixed(1)}%
OARSI Quantitative Composite Score: ${identification.oarsiTotalScore}/100
Mechanical Alignment: ${identification.mechanicalAxisAngle.toFixed(1)}° ${identification.mechanicalAlignment}

KEY RADIOLOGICAL BIOMARKERS DETECTED:
- Medial Joint Space Width: ${measurements.medialJointSpaceWidth} mm (${oaAnalysis.jointSpaceNarrowingMedialPercent}% reduction)
- Lateral Joint Space Width: ${measurements.lateralJointSpaceWidth} mm (Preserved)
- Meniscal Status: Medial meniscus extrusion / maceration (1.4 mm residual thickness)
- Subchondral Sclerosis: Moderate (+380 HU attenuation band)
- Osteophytes: Definite medial femoral marginal spurs (3.8 mm)

CLINICAL DECISION SUPPORT & SURGICAL TRIAGE:
- Recommended Pathway: ${identification.surgicalTriage.recommendedPathway}
- Urgency Level: ${identification.surgicalTriage.urgency}
- Clinical Rationale: ${identification.surgicalTriage.rationale}

Attending Clinician: ${identification.clinicianValidation?.verifiedBy || currentUser.name}
Status: ${identification.clinicianValidation?.isVerified ? 'Verified & Signed Off' : 'Pending Verification'}
Notes: ${clinicianNotes}
=========================================================`;

    navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    showNotification('Structured OA clinical diagnostic summary copied to clipboard!');
    setTimeout(() => setCopiedSummary(false), 3000);
  };

  return (
    <div id="oa-identification-workbench-root" className="space-y-5">
      {/* Workbench Sub-Tab Navigation */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            id="tab-btn-scan-biomarkers"
            onClick={() => setActiveTab('scan-biomarkers')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'scan-biomarkers'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>AI Biomarker Scan Map</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'scan-biomarkers' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
              {identification.biomarkers.length} Identified
            </span>
          </button>

          <button
            id="tab-btn-kl-matrix"
            onClick={() => setActiveTab('kl-matrix')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'kl-matrix'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>K-L Grading Matrix & Simulator</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'kl-matrix' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
              {identification.primaryKlGrade}
            </span>
          </button>

          <button
            id="tab-btn-progression"
            onClick={() => setActiveTab('progression')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'progression'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <TrendingDown className="w-3.5 h-3.5" />
            <span>36-Mo Trajectory Simulator</span>
          </button>

          <button
            id="tab-btn-surgical-triage"
            onClick={() => setActiveTab('surgical-triage')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'surgical-triage'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Surgical Triage & Sign-Off</span>
            {identification.clinicianValidation?.isVerified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-copy-structured-summary"
            onClick={handleCopyStructuredSummary}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            title="Copy structured clinical note for EMR/EHR"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? 'Copied to Clipboard' : 'Copy Clinical EMR Summary'}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: AI BIOMARKER SCAN MAP & INSPECTOR */}
      {activeTab === 'scan-biomarkers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Scan Viewer with Diagnostic Overlays (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-md flex flex-col justify-between space-y-3">
            {/* Scan Toolbar */}
            <div className="flex items-center justify-between text-xs text-slate-300 pb-2 border-b border-slate-800 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                  AI DETECT: {identification.primaryKlGrade} ({identification.compartmentalPhenotype})
                </span>
                <span className="text-[11px] text-slate-400">
                  Conf: {(identification.klConfidence * 100).toFixed(1)}%
                </span>
              </div>

              {/* Windowing Filters */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsInverted(!isInverted)}
                  className={`px-2 py-1 rounded text-[11px] font-mono transition-all cursor-pointer ${
                    isInverted ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                  title="Invert grayscale contrast"
                >
                  Invert
                </button>
                <button
                  onClick={() => {
                    setScanContrast(100);
                    setScanBrightness(100);
                    setIsInverted(false);
                  }}
                  className="p-1 text-slate-400 hover:text-white rounded bg-slate-800"
                  title="Reset filters"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Scan Canvas with Interactive Callouts */}
            <div className="relative w-full h-96 bg-black rounded-xl overflow-hidden flex items-center justify-center select-none border border-slate-800">
              <img
                src={activeCase.scanImageUrl}
                alt="Coronal Knee Scan"
                className="w-full h-full object-cover transition-all duration-150"
                style={{
                  filter: `contrast(${scanContrast}%) brightness(${scanBrightness}%) ${isInverted ? 'invert(1)' : ''}`
                }}
              />

              {/* Heatmap Cartilage Degradation Gradient Overlay */}
              {showCartilageHeatmap && (
                <div className="absolute inset-0 pointer-events-none opacity-40 bg-gradient-to-b from-transparent via-amber-900/30 to-rose-900/40 mix-blend-color-burn" />
              )}

              {/* Medial JSN Caliper Bracket Overlay */}
              {showJsnOverlay && (
                <div
                  className="absolute top-[48%] left-[34%] transform -translate-y-1/2 flex items-center pointer-events-none"
                  style={{ width: '48px', height: '14px' }}
                >
                  <div className="w-full h-full border-t-2 border-b-2 border-rose-500 flex items-center justify-center bg-rose-500/20">
                    <span className="text-[9px] font-black text-rose-300 bg-rose-950/80 px-1 rounded shadow">
                      {measurements.medialJointSpaceWidth} mm
                    </span>
                  </div>
                </div>
              )}

              {/* Lateral JSN Caliper Bracket Overlay */}
              {showJsnOverlay && (
                <div
                  className="absolute top-[47%] left-[62%] transform -translate-y-1/2 flex items-center pointer-events-none"
                  style={{ width: '48px', height: '24px' }}
                >
                  <div className="w-full h-full border-t-2 border-b-2 border-emerald-400 flex items-center justify-center bg-emerald-500/10">
                    <span className="text-[9px] font-black text-emerald-300 bg-emerald-950/80 px-1 rounded shadow">
                      {measurements.lateralJointSpaceWidth} mm
                    </span>
                  </div>
                </div>
              )}

              {/* Interactive Biomarker Hotspots */}
              {identification.biomarkers.map((bm) => {
                const isSelected = bm.id === selectedBiomarkerId;
                let badgeColor = 'bg-rose-500 text-white';
                if (bm.severityGrade.startsWith('None')) badgeColor = 'bg-emerald-500 text-white';
                if (bm.severityGrade.startsWith('Mild')) badgeColor = 'bg-amber-500 text-white';
                if (bm.severityGrade.startsWith('Moderate')) badgeColor = 'bg-orange-500 text-white';

                // Check overlay toggle
                if (bm.category === 'jsn' && !showJsnOverlay) return null;
                if (bm.category === 'osteophyte' && !showOsteophyteOverlay) return null;
                if (bm.category === 'sclerosis' && !showSclerosisOverlay) return null;
                if (bm.category === 'meniscus' && !showMeniscusOverlay) return null;

                return (
                  <button
                    key={bm.id}
                    onClick={() => setSelectedBiomarkerId(bm.id)}
                    style={{ left: `${bm.coordinates.x}%`, top: `${bm.coordinates.y}%` }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all z-10 ${
                      isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                    }`}
                  >
                    <span className="relative flex h-5 w-5">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${badgeColor}`} />
                      <span className={`relative inline-flex rounded-full h-5 w-5 ${badgeColor} border-2 border-white items-center justify-center text-[9px] font-bold shadow-lg`}>
                        {bm.oarsiScore}
                      </span>
                    </span>
                    <span className="absolute left-6 top-0 hidden group-hover:block bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded shadow-lg whitespace-nowrap z-30 font-medium">
                      {bm.name}
                    </span>
                  </button>
                );
              })}

              {/* Anatomical Compass / Labels */}
              <div className="absolute bottom-2 left-2 text-[10px] text-slate-400 font-mono bg-slate-950/80 px-2 py-1 rounded">
                MEDIAL COMPARTMENT (Right Knee)
              </div>
              <div className="absolute bottom-2 right-2 text-[10px] text-slate-400 font-mono bg-slate-950/80 px-2 py-1 rounded">
                LATERAL COMPARTMENT
              </div>
            </div>

            {/* Overlay Layer Toggles */}
            <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-800 text-xs text-slate-300">
              <span className="text-[10px] uppercase font-bold text-slate-500 mr-1">Layer Toggles:</span>
              
              <button
                onClick={() => setShowJsnOverlay(!showJsnOverlay)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  showJsnOverlay ? 'bg-rose-900/60 text-rose-300 border border-rose-700/60' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showJsnOverlay ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>Joint Space (JSN)</span>
              </button>

              <button
                onClick={() => setShowOsteophyteOverlay(!showOsteophyteOverlay)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  showOsteophyteOverlay ? 'bg-orange-900/60 text-orange-300 border border-orange-700/60' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showOsteophyteOverlay ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>Osteophytes</span>
              </button>

              <button
                onClick={() => setShowSclerosisOverlay(!showSclerosisOverlay)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  showSclerosisOverlay ? 'bg-amber-900/60 text-amber-300 border border-amber-700/60' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showSclerosisOverlay ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>Sclerosis</span>
              </button>

              <button
                onClick={() => setShowMeniscusOverlay(!showMeniscusOverlay)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  showMeniscusOverlay ? 'bg-purple-900/60 text-purple-300 border border-purple-700/60' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showMeniscusOverlay ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>Meniscus Extrusion</span>
              </button>

              <button
                onClick={() => setShowCartilageHeatmap(!showCartilageHeatmap)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  showCartilageHeatmap ? 'bg-blue-900/60 text-blue-300 border border-blue-700/60' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {showCartilageHeatmap ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>Cartilage Heatmap</span>
              </button>
            </div>
          </div>

          {/* Biomarker Detailed Inspector (5 cols) */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <Crosshair className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Biomarker Inspector
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      Click any scan marker or select below
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {selectedBiomarker.severityGrade}
                </span>
              </div>

              {/* Biomarker Selector Pills */}
              <div className="grid grid-cols-2 gap-1.5 py-3">
                {identification.biomarkers.map((bm) => (
                  <button
                    key={bm.id}
                    onClick={() => setSelectedBiomarkerId(bm.id)}
                    className={`px-2.5 py-2 rounded-xl text-left text-xs transition-all border cursor-pointer ${
                      bm.id === selectedBiomarkerId
                        ? 'bg-blue-50/80 border-blue-300 text-blue-900 font-bold shadow-xs'
                        : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="truncate font-semibold">{bm.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{bm.quantitativeValue}</div>
                  </button>
                ))}
              </div>

              {/* Selected Biomarker Details */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3 mt-1">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{selectedBiomarker.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{selectedBiomarker.anatomicalLocation}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Quantitative Value</span>
                    <span className="font-mono font-bold text-rose-700">{selectedBiomarker.quantitativeValue}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">OARSI Subgrade</span>
                    <span className="font-mono font-bold text-slate-800">Grade {selectedBiomarker.oarsiScore} / 3</span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Radiological Presentation</span>
                  <p className="leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200 text-slate-700">
                    {selectedBiomarker.description}
                  </p>
                </div>

                <div className="text-xs text-blue-900 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-blue-700 block">Clinical Significance & Impact</span>
                  <p className="leading-relaxed bg-blue-50/60 p-2.5 rounded-lg border border-blue-200 text-blue-900">
                    {selectedBiomarker.clinicalSignificance}
                  </p>
                </div>
              </div>
            </div>

            {/* Phenotype & Alignment Summary */}
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-amber-900">Mechanical Varus Alignment:</span>
              </div>
              <span className="font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                +{identification.mechanicalAxisAngle.toFixed(1)}° Varus
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: KELLGREN-LAWRENCE (K-L) MATRIX & INTERACTIVE SIMULATOR */}
      {activeTab === 'kl-matrix' && (
        <div className="space-y-6">
          {/* Standard K-L Diagnostic Atlas Reference Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {KL_GRADE_STANDARDS.map((std) => {
              const isCurrentPatientGrade = std.grade === identification.primaryKlGrade;
              return (
                <div
                  key={std.grade}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                    isCurrentPatientGrade
                      ? 'bg-blue-50/40 border-blue-500 shadow-md ring-2 ring-blue-400'
                      : 'bg-white border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-slate-900">{std.grade}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${std.badgeBg} border ${std.badgeBorder}`}>
                        {std.title}
                      </span>
                    </div>

                    {isCurrentPatientGrade && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                        <Sparkles className="w-3 h-3 text-blue-600" /> Active Patient Match
                      </span>
                    )}

                    <p className="text-[11px] text-slate-600 leading-snug pt-1">
                      {std.subTitle}
                    </p>
                  </div>

                  <div className="space-y-1 text-[10px] text-slate-600 border-t border-slate-100 pt-2 font-mono">
                    <div><strong className="text-slate-700 font-sans">JSN:</strong> {std.jsnCriteria}</div>
                    <div><strong className="text-slate-700 font-sans">Osteophytes:</strong> {std.osteophyteCriteria}</div>
                    <div><strong className="text-slate-700 font-sans">Sclerosis:</strong> {std.sclerosisCriteria}</div>
                  </div>

                  <div className="text-[10px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-700 block mb-0.5">Clinical Protocol:</span>
                    {std.treatmentSummary}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Staging Playground / Sensitivity Simulator */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Interactive Radiographic Staging Simulator
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Adjust anatomical parameters below to simulate borderline Grade 2 vs Grade 3 vs Grade 4 staging transitions in real time.
                </p>
              </div>

              <button
                onClick={() => {
                  setSimMedialJsn(measurements.medialJointSpaceWidth || 2.1);
                  setSimLateralJsn(measurements.lateralJointSpaceWidth || 5.6);
                  setSimOsteophyteGrade(2);
                  setSimSclerosisGrade(2);
                  setSimBoneDeformity(false);
                  setSimMeniscusExtrusion(3.4);
                }}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Patient Baseline</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sliders Area (2 cols) */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Medial JSN Slider */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">Medial Joint Space (JSW)</span>
                    <span className="font-mono font-bold text-rose-600">{simMedialJsn.toFixed(1)} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="6.0"
                    step="0.1"
                    value={simMedialJsn}
                    onChange={(e) => setSimMedialJsn(parseFloat(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>0.2 mm (Bone-on-bone)</span>
                    <span>5.2 mm (Normal)</span>
                  </div>
                </div>

                {/* Lateral JSN Slider */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">Lateral Joint Space (JSW)</span>
                    <span className="font-mono font-bold text-emerald-600">{simLateralJsn.toFixed(1)} mm</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="7.0"
                    step="0.1"
                    value={simLateralJsn}
                    onChange={(e) => setSimLateralJsn(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>1.0 mm (Collapsed)</span>
                    <span>6.5 mm (Normal)</span>
                  </div>
                </div>

                {/* Osteophyte Severity Select */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">Marginal Osteophytes</span>
                    <span className="font-mono font-bold text-amber-700">
                      {simOsteophyteGrade === 0 ? 'None (0)' : simOsteophyteGrade === 1 ? 'Small / Doubtful (1)' : simOsteophyteGrade === 2 ? 'Definite / Moderate (2)' : 'Large / Prominent (3)'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={simOsteophyteGrade}
                    onChange={(e) => setSimOsteophyteGrade(parseInt(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>None (0)</span>
                    <span>Large spurs (3)</span>
                  </div>
                </div>

                {/* Subchondral Sclerosis Select */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">Subchondral Sclerosis</span>
                    <span className="font-mono font-bold text-purple-700">
                      {simSclerosisGrade === 0 ? 'None (0)' : simSclerosisGrade === 1 ? 'Mild (1)' : simSclerosisGrade === 2 ? 'Moderate (2)' : 'Severe Eburnation (3)'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={simSclerosisGrade}
                    onChange={(e) => setSimSclerosisGrade(parseInt(e.target.value))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>Normal (0)</span>
                    <span>Severe Sclerosis (3)</span>
                  </div>
                </div>

                {/* Meniscus Extrusion */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-700">Meniscal Extrusion</span>
                    <span className="font-mono font-bold text-blue-700">{simMeniscusExtrusion.toFixed(1)} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="5.0"
                    step="0.2"
                    value={simMeniscusExtrusion}
                    onChange={(e) => setSimMeniscusExtrusion(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>0.0 mm (Intact)</span>
                    <span>&gt;3.0 mm (Extruded)</span>
                  </div>
                </div>

                {/* Bone Contour Deformity Toggle */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-xs text-slate-700 block">Gross Bone Contour Deformity</span>
                    <span className="text-[11px] text-slate-400">Condylar flattening / tibial plateau depression</span>
                  </div>
                  <button
                    onClick={() => setSimBoneDeformity(!simBoneDeformity)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      simBoneDeformity ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {simBoneDeformity ? 'Present' : 'Absent'}
                  </button>
                </div>
              </div>

              {/* Dynamic Recalculated Output Box (1 col) */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-2xl text-white flex flex-col justify-between space-y-4 border border-slate-800 shadow-md">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Dynamic Staging Engine Result
                  </span>

                  <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
                    <span className="text-2xl font-black text-amber-400">
                      {dynamicStagingResult.calculatedKlGrade}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      OARSI Score: <strong className="text-white font-bold">{dynamicStagingResult.calculatedOarsiScore}</strong>/100
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Compartmental Phenotype</span>
                      <span className="font-semibold text-white">{dynamicStagingResult.phenotype}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Surgical Pathway</span>
                      <span className="font-semibold text-cyan-300">{dynamicStagingResult.surgicalRecommendation}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs text-slate-300">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Algorithmic Rationale:</span>
                  <p className="leading-snug">{dynamicStagingResult.summaryText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LONGITUDINAL TRAJECTORY & 36-MONTH PROGRESSION SIMULATOR */}
      {activeTab === 'progression' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
                  <TrendingDown className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  36-Month Longitudinal OA Progression Simulator
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Comparative predictive modeling: Natural Disease Trajectory vs Non-Operative Conservative vs Arthroplasty Intervention.
              </p>
            </div>

            {/* Metric Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setTrajectoryMetric('jsn')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  trajectoryMetric === 'jsn' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Joint Space Width (mm)
              </button>
              <button
                onClick={() => setTrajectoryMetric('pain')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  trajectoryMetric === 'pain' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pain Score (VAS 0–10)
              </button>
              <button
                onClick={() => setTrajectoryMetric('cartilage')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  trajectoryMetric === 'cartilage' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Cartilage Volume (%)
              </button>
            </div>
          </div>

          {/* Chart Canvas */}
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {trajectoryMetric === 'jsn' ? (
                <LineChart data={identification.progressionTrajectory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="timeframe" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} unit=" mm" domain={[0, 10]} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Line type="monotone" dataKey="naturalJsnMm" name="Natural Progression (No Intervention)" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="conservativeJsnMm" name="Conservative Care (Injections + PT)" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="5 5" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="surgicalJsnMm" name="Surgical Arthroplasty (UKA/TKA Clearance)" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              ) : trajectoryMetric === 'pain' ? (
                <LineChart data={identification.progressionTrajectory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="timeframe" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} unit=" VAS" domain={[0, 10]} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Line type="monotone" dataKey="naturalPainScore" name="Natural Progression (Worsening Pain)" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="conservativePainScore" name="Conservative (Transient Relief)" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="5 5" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="surgicalPainScore" name="Surgical Arthroplasty (Sustained Relief)" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              ) : (
                <AreaChart data={identification.progressionTrajectory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="timeframe" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} unit=" %" domain={[0, 100]} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Area type="monotone" dataKey="naturalCartilagePct" name="Natural Cartilage Loss" stroke="#EF4444" fill="#FEE2E2" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="conservativeCartilagePct" name="Conservative Retention" stroke="#F59E0B" fill="#FEF3C7" strokeWidth={2} strokeDasharray="4 4" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Timeline Summary Metrics Table */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
            {identification.progressionTrajectory.map((pt) => (
              <div key={pt.timeframe} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{pt.timeframe}</span>
                  <span className="text-[10px] text-slate-400 font-mono">Month {pt.months}</span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Natural JSW:</span>
                    <span className="font-mono font-bold text-rose-600">{pt.naturalJsnMm} mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Pain Score (VAS):</span>
                    <span className="font-mono font-bold text-slate-800">{pt.naturalPainScore} / 10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Cartilage Volume:</span>
                    <span className="font-mono font-bold text-amber-700">{pt.naturalCartilagePct}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SURGICAL TRIAGE & CLINICIAN SIGN-OFF */}
      {activeTab === 'surgical-triage' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Surgical Indication & Decision Support Matrix (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Algorithmic Surgical Decision Support
                </h3>
                <p className="text-xs text-slate-500">
                  Evidence-based qualification protocol for knee preservation vs arthroplasty.
                </p>
              </div>
            </div>

            {/* Recommended Pathway Banner */}
            <div className="p-4 bg-blue-50/80 border border-blue-200 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-blue-700 tracking-wider">
                  Recommended Clinical Pathway
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-600 text-white shadow-xs">
                  {identification.surgicalTriage.urgency}
                </span>
              </div>
              <h4 className="text-lg font-black text-blue-950">
                {identification.surgicalTriage.recommendedPathway}
              </h4>
              <p className="text-xs text-blue-900 leading-relaxed">
                {identification.surgicalTriage.rationale}
              </p>
            </div>

            {/* Surgical Criteria Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Clinical Qualification Criteria Met
              </h4>
              <div className="space-y-2">
                {identification.surgicalTriage.clinicalCriteriaMet.map((crit, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-medium">{crit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alternative Treatment Considerations */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Alternative Clinical Considerations
              </h4>
              <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1 leading-relaxed">
                {identification.surgicalTriage.alternativeOptions.map((alt, idx) => (
                  <li key={idx}>{alt}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Attending Physician Verification & Sign-off Card (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Clinician Verification
                    </h3>
                    <span className="text-[11px] text-slate-500">Human-in-the-loop sign off</span>
                  </div>
                </div>

                {identification.clinicianValidation?.isVerified ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                ) : (
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    Pending Sign-Off
                  </span>
                )}
              </div>

              {/* Adjust K-L Grade dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Clinician-Verified K-L Grade Staging:
                </label>
                <select
                  value={selectedAdjustedGrade}
                  onChange={(e) => setSelectedAdjustedGrade(e.target.value)}
                  className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-blue-500"
                >
                  <option value="Grade 0">Grade 0 — Normal / Preserved</option>
                  <option value="Grade 1">Grade 1 — Doubtful JSN / Osteophytes</option>
                  <option value="Grade 2">Grade 2 — Minimal / Mild OA</option>
                  <option value="Grade 3">Grade 3 — Moderate OA (Definite JSN)</option>
                  <option value="Grade 4">Grade 4 — Severe OA (Bone-on-Bone)</option>
                </select>
              </div>

              {/* Clinician Diagnostic Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Attending Physician Notes & Surgical Indication:
                </label>
                <textarea
                  rows={4}
                  value={clinicianNotes}
                  onChange={(e) => setClinicianNotes(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 text-slate-800 focus:outline-blue-500 resize-none font-sans"
                  placeholder="Enter diagnostic confirmation, patient symptoms correlation, and planned surgical intervention..."
                />
              </div>

              {/* Verification Metadata */}
              {identification.clinicianValidation?.isVerified && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Verified By:</span>
                    <span className="font-semibold text-slate-800">{identification.clinicianValidation.verifiedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Signed Timestamp:</span>
                    <span className="font-mono text-slate-800">{identification.clinicianValidation.verifiedAt}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <button
                id="btn-signoff-oa-verification"
                onClick={handleVerifyClinicianSignoff}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Save Clinician Verification & Sign-Off</span>
              </button>

              <button
                onClick={handleCopyStructuredSummary}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Export Structured EHR Diagnostic Summary</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
