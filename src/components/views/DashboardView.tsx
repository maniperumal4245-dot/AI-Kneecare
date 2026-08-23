import React from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  Users,
  BrainCircuit,
  Clock,
  Crosshair,
  ArrowRight,
  TrendingUp,
  Sparkles,
  PlusCircle,
  Eye,
  FileText,
  Activity,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { WorkflowStepper } from '../common/WorkflowStepper';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const MONTHLY_ANALYTICS_DATA = [
  { month: 'Jan', analyses: 65, implantMatches: 42 },
  { month: 'Feb', analyses: 80, implantMatches: 54 },
  { month: 'Mar', analyses: 95, implantMatches: 68 },
  { month: 'Apr', analyses: 110, implantMatches: 82 },
  { month: 'May', analyses: 140, implantMatches: 105 },
  { month: 'Jun', analyses: 185, implantMatches: 142 }
];

const MODALITY_DISTRIBUTION = [
  { name: 'MRI (Coronal/Sagittal)', value: 68, color: '#0284C7' },
  { name: 'Weight-Bearing X-Ray', value: 24, color: '#10B981' },
  { name: 'High-Res CT Arthrogram', value: 8, color: '#8B5CF6' }
];

export const DashboardView: React.FC = () => {
  const {
    cases,
    activeCase,
    setActiveCaseById,
    setCurrentView,
    triggerOneClickDemo,
    currentUser
  } = useKneeCare();

  const handleSelectCase = (caseId: string, targetView: any = 'ai-analysis') => {
    setActiveCaseById(caseId);
    setCurrentView(targetView);
  };

  return (
    <div id="dashboard-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner / Callout */}
      <div className="bg-gradient-to-r from-[#0B1F3A] via-[#112F58] to-[#1769AA] rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Orthopaedic Decision-Support Dashboard
            </span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Clinical Imaging & Patient-Specific Planning
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            Active patient cohort: <strong className="text-white font-semibold">{cases.length} loaded cases</strong>. 
            AI segmentation accuracy calibrated to sub-millimeter DICOM tolerances.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <button
            id="btn-dashboard-new-analysis"
            onClick={() => setCurrentView('new-analysis')}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Analysis</span>
          </button>
          <button
            id="btn-dashboard-quick-demo"
            onClick={triggerOneClickDemo}
            className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Run Demo Workflow</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Patients</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">1,248</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +14% mo
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Total registered cohort in registry</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">AI Analyses</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <BrainCircuit className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">892</span>
            <span className="text-xs font-semibold text-cyan-600">97.2% Mean Conf</span>
          </div>
          <p className="text-[11px] text-slate-400">Fully segmented medical scans</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Pending Reviews</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">14</span>
            <span className="text-xs font-semibold text-amber-600">Human-in-Loop</span>
          </div>
          <p className="text-[11px] text-slate-400">Cases awaiting surgeon signature</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Implant Cases</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Crosshair className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">340</span>
            <span className="text-xs font-semibold text-emerald-600">94% Avg Fit</span>
          </div>
          <p className="text-[11px] text-slate-400">Pre-op 3D templated cases</p>
        </div>
      </div>

      {/* Interactive Workflow Visualizer */}
      <WorkflowStepper />

      {/* Main Grid: Recent Cases Table + Analytics Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Recent Cases Table */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col justify-between">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Patient Imaging Cases</h3>
              <p className="text-xs text-slate-500">Live triage queue with AI status and confidence metrics</p>
            </div>
            <button
              onClick={() => setCurrentView('patients')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>View All ({cases.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-3 px-4">Patient / ID</th>
                  <th className="py-3 px-3">Age/Sex</th>
                  <th className="py-3 px-3">Knee</th>
                  <th className="py-3 px-3">Modality</th>
                  <th className="py-3 px-3">AI Status</th>
                  <th className="py-3 px-3">Confidence</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cases.map((c) => {
                  const isSelected = activeCase?.id === c.id;
                  return (
                    <tr
                      key={c.id}
                      className={`hover:bg-slate-50/80 transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-50/50' : ''
                      }`}
                      onClick={() => handleSelectCase(c.id, 'ai-analysis')}
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{c.patient.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{c.id} • {c.patient.mrn}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-700 font-medium">
                        {c.patient.age}y / {c.patient.sex.charAt(0)}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-800">{c.patient.kneeSide}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-semibold">
                          {c.patient.scanModality}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <StatusBadge status={c.patient.status} size="sm" />
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5 font-mono font-bold text-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                          <span>{Math.round(c.segmentation.overallConfidence * 100)}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleSelectCase(c.id, 'ai-analysis')}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Open AI Analysis"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleSelectCase(c.id, 'implant-planning')}
                          className="p-1.5 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors cursor-pointer"
                          title="Implant Planning"
                        >
                          <Crosshair className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleSelectCase(c.id, 'reports')}
                          className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Clinical Report"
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

          <div className="p-3 bg-slate-50/60 border-t border-slate-100 text-center text-xs text-slate-500">
            Click any row to load anatomical scan into AI analysis workspace.
          </div>
        </div>

        {/* Right Column (4 cols): Analytics Overview */}
        <div className="lg:col-span-4 space-y-6">
          {/* Monthly Trend Mini Chart */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Monthly Analysis Volume
              </h4>
              <span className="text-[10px] text-blue-600 font-semibold">2026 YTD</span>
            </div>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_ANALYTICS_DATA} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAnalyses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284C7" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#0284C7" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#0F172A', color: '#FFF' }} />
                  <Area type="monotone" dataKey="analyses" stroke="#0284C7" strokeWidth={2} fillOpacity={1} fill="url(#colorAnalyses)" name="AI Analyses" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Imaging Modality Breakdown */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Imaging Modality Breakdown
            </h4>
            <div className="space-y-2 text-xs">
              {MODALITY_DISTRIBUTION.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-slate-700">
                    <span>{item.name}</span>
                    <span className="font-bold font-mono">{item.value}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Safety Notice */}
      <SafetyDisclaimer variant="compact" />
    </div>
  );
};
