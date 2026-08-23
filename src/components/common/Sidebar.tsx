import React from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { AppView } from '../../types';
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  BrainCircuit,
  Ruler,
  Bone,
  Crosshair,
  Box,
  Sliders,
  UserCheck,
  FileText,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Activity,
  Layers,
  Database,
  Home
} from 'lucide-react';

interface NavItem {
  id: string;
  view: AppView;
  label: string;
  icon: React.ElementType;
  badge?: string;
  section?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'nav-dashboard', view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Overview' },
  { id: 'nav-patients', view: 'patients', label: 'Patients', icon: Users, badge: '5' },
  { id: 'nav-new-analysis', view: 'new-analysis', label: 'New Analysis', icon: PlusCircle, section: 'Core AI Workflow' },
  { id: 'nav-ai-analysis', view: 'ai-analysis', label: 'AI Analysis', icon: BrainCircuit, badge: 'Active' },
  { id: 'nav-measurements', view: 'measurements', label: 'Measurements', icon: Ruler },
  { id: 'nav-oa-analysis', view: 'oa-analysis', label: 'OA Identification', icon: Bone, badge: 'AI Staging' },
  { id: 'nav-implant-planning', view: 'implant-planning', label: 'Implant Planning', icon: Crosshair },
  { id: 'nav-3d-viz', view: '3d-visualization', label: '3D Visualization', icon: Box, section: 'Surgical Virtualization' },
  { id: 'nav-virtual-fitting', view: 'virtual-fitting', label: 'Virtual Fitting', icon: Sliders },
  { id: 'nav-implant-db', view: 'implant-database', label: 'Implant Database', icon: Database },
  { id: 'nav-doctor-review', view: 'doctor-review', label: 'Doctor Review', icon: UserCheck, badge: '1 Action', section: 'Clinical Governance' },
  { id: 'nav-reports', view: 'reports', label: 'Reports', icon: FileText },
  { id: 'nav-settings', view: 'settings', label: 'Settings', icon: Settings }
];

export const Sidebar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    isSidebarOpen,
    toggleSidebar,
    activeCase,
    triggerOneClickDemo
  } = useKneeCare();

  return (
    <aside
      id="main-sidebar"
      className={`fixed top-0 left-0 bottom-0 z-40 bg-[#0B1F3A] text-slate-200 border-r border-slate-800 transition-all duration-300 flex flex-col ${
        isSidebarOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 border-b border-slate-800/80 px-4 flex items-center justify-between">
        <div
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo-button"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform shrink-0">
            <Activity className="w-5 h-5 text-white" />
          </div>
          {isSidebarOpen && (
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base text-white tracking-tight">AI-KneeCare</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-400/30">
                  v2.4
                </span>
              </div>
              <p className="text-[10px] text-slate-400 truncate">Clinical Imaging & Planning</p>
            </div>
          )}
        </div>

        <button
          onClick={toggleSidebar}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800/80 hidden lg:block"
          id="toggle-sidebar-button"
          title={isSidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Active Case Quick Chip (when expanded) */}
      {isSidebarOpen && activeCase && (
        <div className="mx-3 my-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div className="overflow-hidden">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-white truncate">
                {activeCase.patient.name}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {activeCase.patient.kneeSide} Knee ({activeCase.patient.scanModality}) • {activeCase.id}
            </p>
          </div>
          <button
            onClick={() => setCurrentView('ai-analysis')}
            className="text-[10px] bg-blue-600/80 hover:bg-blue-600 text-white px-2 py-1 rounded-md font-medium shrink-0"
          >
            View
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-1 scrollbar-thin">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;

          return (
            <React.Fragment key={item.id}>
              {item.section && isSidebarOpen && (
                <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {item.section}
                </div>
              )}
              <button
                id={item.id}
                onClick={() => setCurrentView(item.view)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-xs shadow-blue-500/30'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                } ${!isSidebarOpen ? 'justify-center px-0' : ''}`}
                title={!isSidebarOpen ? item.label : undefined}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-cyan-400'
                  }`}
                />
                {isSidebarOpen && (
                  <span className="truncate flex-1 text-left">{item.label}</span>
                )}
                {isSidebarOpen && item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.badge.includes('Action')
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Demo Action Banner */}
      <div className="p-3 border-t border-slate-800/80">
        {isSidebarOpen ? (
          <div className="p-3 rounded-xl bg-gradient-to-r from-blue-900/50 to-cyan-950/40 border border-blue-500/30 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-xs font-semibold text-white">Hackathon Demo</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-tight">
              Test end-to-end AI analysis, 3D fitting & reports in one click.
            </p>
            <button
              id="sidebar-demo-trigger-btn"
              onClick={triggerOneClickDemo}
              className="w-full py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Run Demo Workflow</span>
            </button>
          </div>
        ) : (
          <button
            onClick={triggerOneClickDemo}
            className="w-full p-2.5 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 flex items-center justify-center"
            title="Run Demo Workflow"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Footer Landing Switch */}
      <div className="p-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 px-3">
        {isSidebarOpen ? (
          <>
            <button
              onClick={() => setCurrentView('landing')}
              className="hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Public Portal</span>
            </button>
            <button
              onClick={() => setCurrentView('login')}
              className="hover:text-cyan-300 cursor-pointer"
            >
              Switch Role
            </button>
          </>
        ) : (
          <button
            onClick={() => setCurrentView('landing')}
            className="w-full flex justify-center py-1 hover:text-cyan-300"
            title="Public Homepage"
          >
            <Home className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
