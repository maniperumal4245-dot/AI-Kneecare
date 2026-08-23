import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { DEMO_IMPLANT_DATABASE } from '../../services/mockAiBackend';
import {
  Layers,
  Search,
  Filter,
  Box,
  Crosshair,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Sliders,
  Eye
} from 'lucide-react';
import { ImplantSpecification } from '../../types';

export const ImplantDatabaseView: React.FC = () => {
  const { setCurrentView, activeCase } = useKneeCare();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSystem, setSelectedSystem] = useState<string>('All');
  const [selectedComponent, setSelectedComponent] = useState<string>('All');
  const [activeImplant, setActiveImplant] = useState<ImplantSpecification>(DEMO_IMPLANT_DATABASE[0]);

  const filteredImplants = DEMO_IMPLANT_DATABASE.filter((item) => {
    const matchesSearch =
      item.systemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.size.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSystem = selectedSystem === 'All' || item.systemName.includes(selectedSystem);
    const matchesComponent =
      selectedComponent === 'All' || item.componentType.includes(selectedComponent);
    return matchesSearch && matchesSystem && matchesComponent;
  });

  return (
    <div id="implant-database-view-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Orthopaedic Implant CAD Catalog
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold border border-cyan-200">
                {DEMO_IMPLANT_DATABASE.length} Calibrated Models
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Parametric dimensional database covering major total knee arthroplasty (TKA) systems.
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentView('implant-planning')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Crosshair className="w-4 h-4" />
          <span>Go to Implant Matching</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search system, size, manufacturer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div>
          <select
            value={selectedSystem}
            onChange={(e) => setSelectedSystem(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          >
            <option value="All">All Systems (Persona, NexGen, Triathlon, Attune)</option>
            <option value="Persona">Persona (Zimmer Biomet)</option>
            <option value="NexGen">NexGen (Zimmer Biomet)</option>
            <option value="Triathlon">Triathlon (Stryker)</option>
            <option value="Attune">Attune (DePuy Synthes)</option>
          </select>
        </div>

        <div>
          <select
            value={selectedComponent}
            onChange={(e) => setSelectedComponent(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          >
            <option value="All">All Retention Designs (CR, PS, UKA)</option>
            <option value="Cruciate-Retaining">Cruciate-Retaining (CR)</option>
            <option value="Posterior-Stabilized">Posterior-Stabilized (PS)</option>
            <option value="Unicondylar">Unicondylar / Partial (UKA)</option>
          </select>
        </div>
      </div>

      {/* Main Layout: List of Implants (7 cols) + Selected Spec Sheet & CAD Preview (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Implant Catalog Cards */}
        <div className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredImplants.map((imp) => {
              const isSelected = activeImplant.id === imp.id;
              return (
                <div
                  key={imp.id}
                  onClick={() => setActiveImplant(imp)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/80 border-blue-600 shadow-md ring-1 ring-blue-600/30'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">{imp.systemName}</span>
                      <span className="text-[11px] text-slate-500">{imp.manufacturer}</span>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 font-mono font-bold text-slate-800">
                      {imp.size}
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Femur (ML × AP)</span>
                      <span className="font-mono font-bold text-slate-800">
                        {imp.femoralWidth} × {imp.femoralAP} mm
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Tibia (ML × AP)</span>
                      <span className="font-mono font-bold text-slate-800">
                        {imp.tibialWidth} × {imp.tibialAP} mm
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Implant Detailed Dossier & 3D Wireframe Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Implant Specification Dossier
                </span>
                <h3 className="text-base font-bold text-slate-900">{activeImplant.systemName}</h3>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-blue-100 text-blue-800">
                {activeImplant.size}
              </span>
            </div>

            {/* Visual CAD Representation */}
            <div className="bg-[#0B1F3A] rounded-2xl p-6 text-white flex flex-col items-center justify-center relative overflow-hidden">
              <svg className="w-48 h-32" viewBox="0 0 200 120" fill="none">
                <path
                  d="M30,20 C50,15 150,15 170,20 C180,45 165,85 150,95 C135,105 110,75 100,75 C90,75 65,105 50,95 C35,85 20,45 30,20 Z"
                  fill="#1E293B"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
                <circle cx="65" cy="50" r="12" fill="#0284C7" fillOpacity="0.4" stroke="#38BDF8" />
                <circle cx="135" cy="50" r="12" fill="#0284C7" fillOpacity="0.4" stroke="#38BDF8" />
              </svg>
              <span className="text-[10px] font-mono text-cyan-300 mt-2">
                CAD SURFACE PROFILE • {activeImplant.material}
              </span>
            </div>

            {/* Spec Data Grid */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-500">Manufacturer:</span>
                <span className="font-bold text-slate-800">{activeImplant.manufacturer || 'Standard'}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-500">Fixation Method:</span>
                <span className="font-bold text-slate-800">{activeImplant.fixation || 'Cemented (PMMA)'}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-500">Bearing Insert:</span>
                <span className="font-bold text-slate-800">{activeImplant.bearingType || 'Fixed / Modular'}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-500">Poly Thickness Options:</span>
                <span className="font-mono font-bold text-slate-800">
                  {activeImplant.thicknessOptionsMm && activeImplant.thicknessOptionsMm.length > 0
                    ? activeImplant.thicknessOptionsMm.join(', ')
                    : '8, 10, 12, 14'}{' '}
                  mm
                </span>
              </div>
            </div>

            <button
              onClick={() => setCurrentView('3d-visualization')}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Box className="w-4 h-4 text-cyan-200" />
              <span>Preview in 3D Workspace</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
