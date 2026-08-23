import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import { DEMO_IMPLANT_DATABASE } from '../../services/mockAiBackend';
import {
  Crosshair,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Box,
  Sliders,
  Sparkles,
  Layers,
  ChevronRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

export const ImplantPlanningView: React.FC = () => {
  const {
    activeCase,
    selectedCandidate,
    setSelectedCandidate,
    setCurrentView
  } = useKneeCare();

  const [systemFilter, setSystemFilter] = useState<string>('All');
  const [componentFilter, setComponentFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!activeCase) return null;

  const { patient, measurements, implantCandidates } = activeCase;
  const currentCandidate = selectedCandidate || implantCandidates[0];

  // Filtered implants
  const filteredImplants = DEMO_IMPLANT_DATABASE.filter((imp) => {
    const matchesSystem = systemFilter === 'All' || imp.systemName.includes(systemFilter);
    const matchesComponent = componentFilter === 'All' || imp.componentType.includes(componentFilter);
    const matchesSearch =
      imp.systemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      imp.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      imp.size.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSystem && matchesComponent && matchesSearch;
  });

  // Dimensional Comparison Bar Chart Data
  const dimensionalComparisonData = currentCandidate
    ? [
        {
          dimension: 'Femoral ML Width',
          patient: measurements.femoralWidth,
          implant: currentCandidate.implant.femoralWidth,
          delta: currentCandidate.femoralWidthDelta
        },
        {
          dimension: 'Femoral AP Depth',
          patient: measurements.femoralAP,
          implant: currentCandidate.implant.femoralAP,
          delta: currentCandidate.femoralAPDelta
        },
        {
          dimension: 'Tibial ML Width',
          patient: measurements.tibialWidth,
          implant: currentCandidate.implant.tibialWidth,
          delta: currentCandidate.tibialWidthDelta
        },
        {
          dimension: 'Tibial AP Depth',
          patient: measurements.tibialAP,
          implant: currentCandidate.implant.tibialAP,
          delta: currentCandidate.tibialAPDelta
        }
      ]
    : [];

  return (
    <div id="implant-planning-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Crosshair className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Patient-Specific Implant Planning
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold border border-cyan-200">
                Parametric CAD Matching
              </span>
            </div>
            <p className="text-xs text-slate-500">
              AI-assisted dimensional matching score comparing patient anatomical calipers against industry total knee systems.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentView('3d-visualization')}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Box className="w-4 h-4 text-cyan-400" />
            <span>3D Visualization</span>
          </button>
          <button
            onClick={() => setCurrentView('virtual-fitting')}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Virtual Fitting</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3-Panel Main Layout: Patient Anatomy (Left) | Implant Database (Middle) | Ranked Candidates (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT PANEL: Patient Anatomy Profile (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Target Patient Anatomy
              </span>
              <h3 className="text-sm font-bold text-slate-900">{patient.name}</h3>
              <p className="text-[11px] text-slate-500">
                {patient.age}y {patient.sex} • {patient.kneeSide} Knee
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-500 block">Femoral ML Width</span>
                <span className="text-lg font-mono font-extrabold text-slate-900">
                  {measurements.femoralWidth} mm
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-500 block">Femoral AP Dimension</span>
                <span className="text-lg font-mono font-extrabold text-slate-900">
                  {measurements.femoralAP} mm
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-500 block">Tibial ML Width</span>
                <span className="text-lg font-mono font-extrabold text-slate-900">
                  {measurements.tibialWidth} mm
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-500 block">Tibial AP Dimension</span>
                <span className="text-lg font-mono font-extrabold text-slate-900">
                  {measurements.tibialAP} mm
                </span>
              </div>

              <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200">
                <span className="text-[11px] text-amber-800 font-semibold block">Aspect Ratio:</span>
                <span className="font-mono text-sm font-bold text-amber-900">
                  {(measurements.femoralAP / measurements.femoralWidth).toFixed(3)}
                </span>
                <p className="text-[10px] text-amber-700 mt-0.5">Femoral AP/ML proportion</p>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE PANEL: Implant Database & Filters (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-blue-600" />
                Implant Database
              </h3>
              <span className="text-[11px] text-slate-400 font-mono">
                {filteredImplants.length} Specs
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search system, manufacturer, size..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[10px] font-semibold text-slate-500 block mb-1">System:</label>
                <select
                  value={systemFilter}
                  onChange={(e) => setSystemFilter(e.target.value)}
                  className="w-full p-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="All">All Systems</option>
                  <option value="Persona">Persona (Zimmer)</option>
                  <option value="NexGen">NexGen (Zimmer)</option>
                  <option value="Triathlon">Triathlon (Stryker)</option>
                  <option value="Attune">Attune (DePuy)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Design:</label>
                <select
                  value={componentFilter}
                  onChange={(e) => setComponentFilter(e.target.value)}
                  className="w-full p-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="All">All Designs</option>
                  <option value="Cruciate-Retaining">CR (Cruciate-Retaining)</option>
                  <option value="Posterior-Stabilized">PS (Posterior-Stabilized)</option>
                  <option value="Unicondylar">UKA (Partial)</option>
                </select>
              </div>
            </div>

            {/* Implant List */}
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredImplants.map((imp) => {
                const isCurrent = currentCandidate?.implant.id === imp.id;
                return (
                  <div
                    key={imp.id}
                    className={`p-3 rounded-xl border text-xs transition-all ${
                      isCurrent
                        ? 'bg-blue-50/80 border-blue-500 shadow-xs'
                        : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{imp.systemName}</p>
                        <p className="text-[11px] text-slate-500">
                          {imp.manufacturer} • {imp.componentType}
                        </p>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono font-bold">
                        {imp.size}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mt-2 pt-2 border-t border-slate-200/60 text-[11px]">
                      <div>
                        <span className="text-slate-400">Femur: </span>
                        <span className="font-mono font-semibold text-slate-800">
                          {imp.femoralWidth} × {imp.femoralAP} mm
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">Tibia: </span>
                        <span className="font-mono font-semibold text-slate-800">
                          {imp.tibialWidth} × {imp.tibialAP} mm
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Ranked Candidates & Dimensional Chart (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Candidates Ranking Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Ranked Implant Candidates
              </h3>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                AI-Assisted Dimensional Matching
              </span>
            </div>

            {/* Candidates List */}
            <div className="space-y-2.5">
              {implantCandidates.map((cand) => {
                const isSelected = currentCandidate?.implant.id === cand.implant.id;
                return (
                  <button
                    key={cand.implant.id}
                    id={`btn-ranked-candidate-${cand.rank}`}
                    onClick={() => setSelectedCandidate(cand)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/90 border-blue-600 shadow-md ring-1 ring-blue-600/30'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          0{cand.rank}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">
                            {cand.implant.systemName}
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            {cand.implant.size} • {cand.implant.componentType}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-lg font-mono font-black text-blue-700">
                          {cand.matchScore}%
                        </span>
                        <span className="text-[10px] text-slate-400 block">Match Score</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-200/70 text-[11px]">
                      <div className="flex items-center gap-1 text-slate-600">
                        <span>Femoral Match:</span>
                        <strong className="text-cyan-700 font-mono">{cand.femoralMatchScore}%</strong>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <span>Tibial Match:</span>
                        <strong className="text-emerald-700 font-mono">{cand.tibialMatchScore}%</strong>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dimensional Bar Chart: Patient vs Selected Implant */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Dimensional Comparison: Patient vs Selected Candidate (mm)
              </h4>
              <span className="text-[10px] text-slate-400">Δ Difference</span>
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dimensionalComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="dimension" tick={{ fontSize: 9, fill: '#64748B' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} unit="mm" />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 4 }} />
                  <Bar dataKey="patient" name="Patient Anatomy" fill="#0284C7" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="implant" name="Implant Dimension" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
