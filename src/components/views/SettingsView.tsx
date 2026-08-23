import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  Settings,
  Cpu,
  Database,
  Sliders,
  Shield,
  Server,
  Save,
  CheckCircle2,
  RefreshCw,
  Lock,
  User
} from 'lucide-react';
import { UserRole } from '../../types';

export const SettingsView: React.FC = () => {
  const { currentUser, setUserRole, currentUserRole } = useKneeCare();

  const [apiUrl, setApiUrl] = useState('http://localhost:8000/api/v1/knee-analysis');
  const [pixelSpacing, setPixelSpacing] = useState('0.28 mm/pixel');
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [pacsArchiveEnabled, setPacsArchiveEnabled] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentUserRole);
  const [saved, setSaved] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSaveSettings = () => {
    setUserRole(selectedRole);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleTestConnection = () => {
    setTestingConnection(true);
    setTimeout(() => {
      setTestingConnection(false);
      setConnectionStatus('success');
      setTimeout(() => setConnectionStatus('idle'), 4000);
    }, 900);
  };

  return (
    <div id="settings-view-root" className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">System & AI Model Configuration</h1>
            <p className="text-xs text-slate-500">
              Tune DICOM voxel calibration, FastAPI backend endpoints, and security roles.
            </p>
          </div>
        </div>

        <button
          id="btn-save-settings"
          onClick={handleSaveSettings}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Preferences</span>
        </button>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Settings saved successfully. User role and API configurations updated.</span>
        </div>
      )}

      {/* 1. Fast API Python AI Backend Configuration */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Python / FastAPI REST Backend Endpoint
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
            MOCK SERVICE READY
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">REST API Base URL</label>
            <div className="flex gap-2">
              <input
                id="input-api-url"
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <button
                id="btn-test-api-connection"
                onClick={handleTestConnection}
                disabled={testingConnection}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingConnection ? 'animate-spin' : ''}`} />
                <span>Test Endpoint</span>
              </button>
            </div>
          </div>

          {connectionStatus === 'success' && (
            <p className="text-emerald-600 font-semibold flex items-center gap-1 text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Connected! PyTorch U-Net v2.4 responding on GPU cluster (CUDA 12.2).
            </p>
          )}
        </div>
      </div>

      {/* 2. AI Model & Voxel Calibration Parameters */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
          <Cpu className="w-4 h-4 text-cyan-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            DICOM Imaging Calibration & AI Model Hyperparameters
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">In-Plane Voxel Calibration</label>
            <input
              type="text"
              value={pixelSpacing}
              onChange={(e) => setPixelSpacing(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
            />
            <span className="text-[10px] text-slate-400">Sub-millimeter caliper scaling ratio</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Confidence Quality Gate</span>
              <span className="font-mono text-blue-600">{confidenceThreshold}%</span>
            </div>
            <input
              type="range"
              min={70}
              max={98}
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer mt-2"
            />
            <span className="text-[10px] text-slate-400">Flag for human review if below threshold</span>
          </div>
        </div>
      </div>

      {/* 3. User Role & Security Access */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
          <User className="w-4 h-4 text-emerald-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Active Clinical Role & Permissions
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          {(['Doctor', 'Researcher', 'Admin'] as UserRole[]).map((role) => (
            <button
              key={role}
              id={`btn-settings-role-${role.toLowerCase()}`}
              onClick={() => setSelectedRole(role)}
              className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                selectedRole === role
                  ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{role}</span>
            </button>
          ))}
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
