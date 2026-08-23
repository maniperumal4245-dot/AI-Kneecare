import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import { OaIdentificationWorkbench } from '../clinical/OaIdentificationWorkbench';
import {
  OA_REFERENCE_POPULATION,
  MENISCUS_THICKNESS_DISTRIBUTION,
  JOINT_SPACE_SCATTER_DATA
} from '../../services/mockAiBackend';
import {
  Bone,
  Activity,
  ArrowRight,
  TrendingDown,
  Info,
  Layers,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Sliders,
  BarChart3,
  Crosshair
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export const OaAnalysisView: React.FC = () => {
  const { activeCase, setCurrentView } = useKneeCare();
  const [sectionMode, setSectionMode] = useState<'identification' | 'cohorts'>('identification');

  if (!activeCase) return null;

  const { patient, measurements, oaAnalysis } = activeCase;

  // Radar comparison data
  const radarData = [
    { metric: 'Meniscus Height', patientScore: 35, healthyReference: 85, oaBenchmark: 40 },
    { metric: 'Medial JSW', patientScore: 38, healthyReference: 90, oaBenchmark: 35 },
    { metric: 'Lateral JSW', patientScore: 88, healthyReference: 90, oaBenchmark: 80 },
    { metric: 'Cartilage Index', patientScore: 32, healthyReference: 85, oaBenchmark: 30 },
    { metric: 'Osteophyte Margin', patientScore: 45, healthyReference: 95, oaBenchmark: 40 }
  ];

  return (
    <div id="oa-analysis-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Bone className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Osteoarthritis (OA) Identification & Staging
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-200">
                {oaAnalysis.klGradeEquivalent} Equiv.
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold border border-blue-200">
                {oaAnalysis.patternCategory}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              AI-driven multi-compartmental biomarker identification, K-L radiological staging, and 36-month trajectory prediction.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              id="btn-section-identification"
              onClick={() => setSectionMode('identification')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                sectionMode === 'identification' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>OA Identification Workbench</span>
            </button>
            <button
              id="btn-section-cohorts"
              onClick={() => setSectionMode('cohorts')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                sectionMode === 'cohorts' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Population Cohorts</span>
            </button>
          </div>

          <button
            onClick={() => setCurrentView('implant-planning')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Implant Planning</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mandatory Regulated Warning */}
      <SafetyDisclaimer
        variant="warning"
        customText="AI-KneeCare provides quantitative decision-support/research analysis and does not replace professional diagnosis. Results reflect OA-associated measurement patterns, not a definitive diagnosis."
      />

      {/* Top Overview Cards: Patient Information + OA Quantitative Score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Patient Profile Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Patient Profile</span>
          <h3 className="text-base font-bold text-slate-900">{patient.name}</h3>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
            <div>
              <span className="text-slate-400 block">Age / Sex:</span>
              <span className="font-semibold text-slate-800">{patient.age} yrs • {patient.sex}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Affected Knee:</span>
              <span className="font-semibold text-slate-800">{patient.kneeSide} Knee</span>
            </div>
            <div>
              <span className="text-slate-400 block">Modality:</span>
              <span className="font-semibold text-slate-800">{patient.scanModality}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Record Number:</span>
              <span className="font-mono text-slate-800">{patient.mrn}</span>
            </div>
          </div>
        </div>

        {/* OA-Associated Pattern Score */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400">
              OA-Associated Measurement Pattern
            </span>
            <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              {oaAnalysis.klGradeEquivalent} Equiv.
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-600">{oaAnalysis.oaPatternAssociationScore}</span>
            <span className="text-xs font-semibold text-slate-500">/ 100 Index</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 rounded-full"
              style={{ width: `${oaAnalysis.oaPatternAssociationScore}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">
            Medial compartment narrowing: <strong className="text-slate-800 font-semibold">{oaAnalysis.jointSpaceNarrowingMedialPercent}% reduction</strong> ({measurements.medialJointSpaceWidth} mm)
          </p>
        </div>

        {/* Population Percentile Ranking */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Cohort Percentile Distribution</span>
          <div className="space-y-2 pt-1 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">Meniscus Thickness:</span>
              <span className="font-mono font-bold text-amber-700">
                {oaAnalysis.referenceComparison.meniscusThicknessPercentile}th Percentile
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Joint Space Width:</span>
              <span className="font-mono font-bold text-amber-700">
                {oaAnalysis.referenceComparison.jointSpacePercentile}th Percentile
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Femur-to-Tibia Ratio:</span>
              <span className="font-mono font-bold text-slate-800">
                {oaAnalysis.referenceComparison.femurTibiaRatio}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: PRIMARY OA IDENTIFICATION WORKBENCH */}
      {sectionMode === 'identification' && (
        <OaIdentificationWorkbench />
      )}

      {/* SECTION 2: COMPARATIVE POPULATION CHARTS GRID */}
      {sectionMode === 'cohorts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Meniscus Thickness Distribution Comparison */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Meniscus Regional Thickness: Patient vs Cohort Averages (mm)
                </h3>
                <span className="text-[10px] text-slate-400">Coronal Slice</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MENISCUS_THICKNESS_DISTRIBUTION} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="zone" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} unit="mm" />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                    <Bar dataKey="healthyAvg" name="Healthy Reference Avg" fill="#0284C7" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="oaCohortAvg" name="OA Cohort Benchmark" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="activePatient" name={`Active Patient (${patient.name})`} fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Age vs Meniscus & Joint Space Progression */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Age Cohort Reference: Healthy vs OA Joint Space (mm)
                </h3>
                <span className="text-[10px] text-slate-400">Demographic Bands</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={OA_REFERENCE_POPULATION} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="ageGroup" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} unit="mm" />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                    <Line type="monotone" dataKey="healthyJointSpace" name="Healthy Joint Space (mm)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="oaJointSpace" name="OA Reference Joint Space (mm)" stroke="#EF4444" strokeWidth={2.5} strokeDasharray="4 4" dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Multi-Parameter Radar Risk Profile */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Multi-Compartment Morphological Radar Profile
              </h3>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="75%">
                    <PolarGrid stroke="#CBD5E1" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#475569' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                    <Radar name="Active Patient" dataKey="patientScore" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.4} />
                    <Radar name="Healthy Reference" dataKey="healthyReference" stroke="#0284C7" fill="#0284C7" fillOpacity={0.15} />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 4 }} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Card 4: Key Clinical Findings Checklist */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Quantitative Radiological Findings
                </h3>
                <span className="text-[10px] font-mono text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded font-bold">
                  Automated Analysis
                </span>
              </div>

              <div className="space-y-2.5">
                {oaAnalysis.keyFindings.map((finding, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{finding}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-xs text-blue-900 space-y-1">
                <span className="font-bold block">Decision-Support Recommendation:</span>
                <p className="text-blue-800 leading-relaxed">
                  Patient exhibits severe medial compartment joint space narrowing with preserved lateral compartment. Candidate for patient-specific implant templating or unicompartmental / bicondylar arthroplasty review.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
