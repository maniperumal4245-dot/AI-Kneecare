import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { StatusBadge } from '../common/StatusBadge';
import { RichTextClinicalNotesEditor } from '../clinical/RichTextClinicalNotesEditor';
import {
  Users,
  Search,
  Filter,
  PlusCircle,
  Eye,
  Crosshair,
  FileText,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Calendar,
  Activity,
  Ruler,
  AlertTriangle,
  Stethoscope,
  Trash2,
  Copy,
  Check,
  Tag,
  Clock,
  UserCheck,
  ChevronRight,
  TrendingDown,
  Layers
} from 'lucide-react';
import { CaseStatus, ScanModality, ClinicalObservation } from '../../types';

export const PatientHistoryView: React.FC = () => {
  const {
    cases,
    activeCase,
    setActiveCaseById,
    setCurrentView,
    deleteClinicalObservation,
    showNotification
  } = useKneeCare();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [modalityFilter, setModalityFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.patient.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.patient.status === statusFilter;
    const matchesModality = modalityFilter === 'All' || c.patient.scanModality === modalityFilter;
    return matchesSearch && matchesStatus && matchesModality;
  });

  const handleOpenCase = (caseId: string, targetView: any = 'ai-analysis') => {
    setActiveCaseById(caseId);
    setCurrentView(targetView);
  };

  const handleCopyNote = (obs: ClinicalObservation) => {
    // Strip HTML tags for clean clipboard copying
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = obs.contentHtml;
    const text = `[${obs.category}] ${obs.authorName} (${obs.timestamp})\nScore: ${obs.vitalOrFunctionalScore || 'N/A'}\n${tempDiv.innerText}`;
    navigator.clipboard.writeText(text);
    setCopiedId(obs.id);
    showNotification('Observation copied to clipboard.');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const observations = activeCase?.clinicalObservations || [];
  const filteredObservations = observations.filter(
    (obs) => categoryFilter === 'All' || obs.category === categoryFilter
  );

  const getCategoryBadgeClass = (category: ClinicalObservation['category']) => {
    switch (category) {
      case 'Physical Exam':
        return 'bg-purple-100/90 text-purple-800 border-purple-200';
      case 'Subjective Finding':
        return 'bg-blue-100/90 text-blue-800 border-blue-200';
      case 'Symptom Progression':
        return 'bg-amber-100/90 text-amber-800 border-amber-200';
      case 'Surgical Indication':
        return 'bg-rose-100/90 text-rose-800 border-rose-200';
      case 'Follow-up Note':
        return 'bg-emerald-100/90 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div id="patient-history-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-xs">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Patient Imaging Cohort Directory & Clinical Dossier
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold border border-cyan-200">
                {cases.length} Loaded Cases
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Correlate quantitative AI-derived metrics with subjective clinician findings & rich-text observations.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-patient-history-new-analysis"
            onClick={() => setCurrentView('new-analysis')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Analysis Scan</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search patient name, MRN, Case ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 cursor-pointer"
          >
            <option value="All">All Pipeline Statuses</option>
            <option value="Approved">Approved by Physician</option>
            <option value="Completed">AI Processing Completed</option>
            <option value="Review Required">Review Required</option>
            <option value="Processing">Active Ingestion</option>
          </select>
        </div>

        <div>
          <select
            value={modalityFilter}
            onChange={(e) => setModalityFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 cursor-pointer"
          >
            <option value="All">All Imaging Modalities</option>
            <option value="MRI">High-Field MRI</option>
            <option value="X-Ray">Weight-Bearing X-Ray</option>
            <option value="CT">Orthopaedic CT</option>
          </select>
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Patient Scans Directory
            </h3>
            <span className="text-[11px] text-slate-400">
              (Click any row to load clinical observations dossier below)
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Selected Case: <strong className="text-blue-700">{activeCase?.patient.name}</strong> ({activeCase?.id})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                <th className="py-3.5 px-4">Patient Profile</th>
                <th className="py-3.5 px-3">Age / Sex</th>
                <th className="py-3.5 px-3">Target Knee</th>
                <th className="py-3.5 px-3">Modality & Date</th>
                <th className="py-3.5 px-3">AI Status</th>
                <th className="py-3.5 px-3">Observations</th>
                <th className="py-3.5 px-3">Segmentation Conf</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCases.map((c) => {
                const isSelected = activeCase?.id === c.id;
                const obsCount = c.clinicalObservations?.length || 0;
                return (
                  <tr
                    key={c.id}
                    className={`hover:bg-blue-50/40 transition-colors cursor-pointer ${
                      isSelected ? 'bg-blue-50/80 border-l-4 border-blue-600' : ''
                    }`}
                    onClick={() => setActiveCaseById(c.id)}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div>
                          <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                            <span>{c.patient.name}</span>
                            {isSelected && (
                              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-600 text-white">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {c.id} • {c.patient.mrn}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-700 font-medium">
                      {c.patient.age}y / {c.patient.sex}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="font-semibold text-slate-800">{c.patient.kneeSide} Knee</span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-600">
                      <span className="font-semibold text-slate-900">{c.patient.scanModality}</span>
                      <span className="text-[10px] text-slate-400 block">{c.patient.scanDate}</span>
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusBadge status={c.patient.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          obsCount > 0
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                      >
                        <Stethoscope className="w-3 h-3" />
                        <span>{obsCount} note{obsCount !== 1 ? 's' : ''}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5 font-mono font-bold text-slate-800">
                        <span className="w-2 h-2 rounded-full bg-cyan-500" />
                        <span>{Math.round(c.segmentation.overallConfidence * 100)}%</span>
                      </div>
                    </td>
                    <td
                      className="py-3.5 px-4 text-right space-x-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => handleOpenCase(c.id, 'ai-analysis')}
                        className="p-1.5 text-blue-600 hover:bg-blue-100/60 rounded-lg transition-colors cursor-pointer"
                        title="AI Analysis Dashboard"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenCase(c.id, 'implant-planning')}
                        className="p-1.5 text-cyan-600 hover:bg-cyan-100/60 rounded-lg transition-colors cursor-pointer"
                        title="Implant Planning & 3D Matching"
                      >
                        <Crosshair className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenCase(c.id, 'reports')}
                        className="p-1.5 text-slate-600 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
                        title="Full Clinical Report"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SELECTED PATIENT CLINICAL DOSSIER & RICH-TEXT OBSERVATIONS */}
      {activeCase && (
        <div id="patient-dossier-clinical-section" className="space-y-6">
          {/* Section Banner */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-5 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/30 text-cyan-300 border border-blue-400/30">
                  Active Clinical Dossier
                </span>
                <span className="text-xs text-slate-300 font-mono">
                  {activeCase.id} • MRN: {activeCase.patient.mrn}
                </span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <span>{activeCase.patient.name}</span>
                <span className="text-sm font-normal text-slate-300">
                  ({activeCase.patient.age}y {activeCase.patient.sex} • {activeCase.patient.kneeSide} Knee {activeCase.patient.scanModality})
                </span>
              </h2>
              <p className="text-xs text-slate-300 max-w-2xl">
                <strong className="text-white">Indication:</strong> {activeCase.patient.clinicalIndication}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleOpenCase(activeCase.id, 'ai-analysis')}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>View Full AI Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* AI-Generated Metrics Cards Grid (Side-by-side alongside observations) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-blue-600" />
                <span>AI-Generated Quantitative Metrics (Reference Baseline)</span>
              </h3>
              <span className="text-[11px] text-slate-500">
                Segmented via Deep Convolutional Pipeline (v2.4)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* OA Pattern Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      OA Pattern Association
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      {activeCase.oaAnalysis.klGradeEquivalent}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 font-mono mb-1">
                    {activeCase.oaAnalysis.oaPatternAssociationScore}
                    <span className="text-xs font-normal text-slate-400">/100</span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 mb-2">
                    {activeCase.oaAnalysis.patternCategory}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                  <span>Cartilage Wear Index:</span>
                  <strong className="text-slate-800">{activeCase.oaAnalysis.cartilageWearIndex}%</strong>
                </div>
              </div>

              {/* Joint Space Narrowing Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Joint Space Width
                    </span>
                    <TrendingDown className="w-4 h-4 text-rose-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 font-mono mb-1">
                    {activeCase.measurements.medialJointSpaceWidth}
                    <span className="text-xs font-normal text-slate-400"> mm medial</span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 mb-2">
                    Lateral JSW: <strong className="text-slate-800">{activeCase.measurements.lateralJointSpaceWidth} mm</strong>
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                  <span>Medial JSN Percent:</span>
                  <strong className="text-rose-600 font-bold">
                    -{activeCase.oaAnalysis.jointSpaceNarrowingMedialPercent}%
                  </strong>
                </div>
              </div>

              {/* Meniscus Dimensions Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Meniscus Thickness
                    </span>
                    <Ruler className="w-4 h-4 text-cyan-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 font-mono mb-1">
                    {activeCase.measurements.meniscusAverageThickness}
                    <span className="text-xs font-normal text-slate-400"> mm avg</span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 mb-2">
                    Posterior Horn: <strong className="text-slate-800">{activeCase.measurements.meniscusPosteriorThickness} mm</strong>
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                  <span>Cohort Percentile:</span>
                  <strong className="text-slate-800">
                    {activeCase.oaAnalysis.referenceComparison.meniscusThicknessPercentile}th percentile
                  </strong>
                </div>
              </div>

              {/* Matched Implant Candidate Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      AI Matched Implant
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Rank 1
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 truncate mb-1">
                    {activeCase.implantCandidates[0]?.implant.systemName || 'Persona PS'}
                  </div>
                  <p className="text-xs font-medium text-slate-600 mb-2">
                    Size: {activeCase.implantCandidates[0]?.implant.size || 'Size E'} • Match: <strong className="text-emerald-700">{activeCase.implantCandidates[0]?.matchScore || 94}%</strong>
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                  <span>Overhang Risk:</span>
                  <strong className="text-emerald-700 font-bold">
                    {activeCase.implantCandidates[0]?.overhangRisk || 'Low'}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* Clinician Observation Field & Timeline Stream */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Rich-Text Editor Form (Left 6 or 7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <RichTextClinicalNotesEditor caseId={activeCase.id} />
            </div>

            {/* Observations History & Timeline (Right 5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-blue-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Subjective Observations Feed ({filteredObservations.length})
                    </h3>
                  </div>

                  {/* Filter by Category */}
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="text-[11px] bg-slate-50 border border-slate-200 font-medium text-slate-700 rounded-lg px-2 py-1"
                  >
                    <option value="All">All Categories</option>
                    <option value="Subjective Finding">Subjective Findings</option>
                    <option value="Physical Exam">Physical Exams</option>
                    <option value="Symptom Progression">Symptom Progression</option>
                    <option value="Surgical Indication">Surgical Indications</option>
                    <option value="Follow-up Note">Follow-up Notes</option>
                  </select>
                </div>

                {filteredObservations.length === 0 ? (
                  <div className="py-8 text-center bg-slate-50/70 rounded-xl border border-dashed border-slate-200 p-4">
                    <Stethoscope className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-700 mb-1">
                      No clinical observations logged for this filter.
                    </p>
                    <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                      Use the rich-text editor on the left to append subjective exam findings, functional scores, or surgical indications.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3.5 max-h-[600px] overflow-y-auto pr-1">
                    {filteredObservations.map((obs) => {
                      const isCopied = copiedId === obs.id;
                      return (
                        <div
                          key={obs.id}
                          className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:bg-slate-50 transition-all space-y-2.5 relative group"
                        >
                          {/* Header row */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              {obs.authorAvatar ? (
                                <img
                                  src={obs.authorAvatar}
                                  alt={obs.authorName}
                                  className="w-6 h-6 rounded-full object-cover border border-slate-200"
                                />
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center">
                                  {obs.authorName.charAt(0)}
                                </div>
                              )}
                              <div>
                                <div className="text-xs font-bold text-slate-900 leading-tight">
                                  {obs.authorName}
                                </div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {obs.timestamp} • {obs.authorRole}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getCategoryBadgeClass(
                                  obs.category
                                )}`}
                              >
                                {obs.category}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyNote(obs)}
                                title="Copy note text"
                                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 rounded transition-colors cursor-pointer"
                              >
                                {isCopied ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteClinicalObservation(activeCase.id, obs.id)}
                                title="Delete observation"
                                className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Vital or Functional Score Pill */}
                          {obs.vitalOrFunctionalScore && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-cyan-50 border border-cyan-200 text-cyan-800 text-[11px] font-mono font-semibold">
                              <Activity className="w-3 h-3 text-cyan-600" />
                              <span>{obs.vitalOrFunctionalScore}</span>
                            </div>
                          )}

                          {/* Rendered Rich-Text Content */}
                          <div
                            className="text-xs text-slate-800 leading-relaxed [&_p]:mb-1 [&_strong]:font-bold [&_strong]:text-slate-950 [&_em]:italic [&_h3]:font-bold [&_h3]:text-xs [&_h3]:text-slate-900 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4"
                            dangerouslySetInnerHTML={{ __html: obs.contentHtml }}
                          />

                          {/* Tags */}
                          {obs.tags && obs.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {obs.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
