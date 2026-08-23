import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  FileCheck,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sliders,
  Sparkles,
  ArrowRight,
  Shield,
  Stethoscope,
  Lock,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DoctorReviewView: React.FC = () => {
  const {
    activeCase,
    selectedCandidate,
    approveCaseReview,
    setCurrentView,
    currentUser
  } = useKneeCare();

  const [doctorName, setDoctorName] = useState(currentUser.name);
  const [notes, setNotes] = useState(
    'Reviewed 3D anatomical contours and bone caliper measurements. Persona Size 7 CR selected. Recommend 5° valgus distal femoral cut and 3° posterior tibial slope.'
  );
  const [hasConfirmedCheckbox, setHasConfirmedCheckbox] = useState(false);
  const [isApprovedLocal, setIsApprovedLocal] = useState(false);

  if (!activeCase) return null;

  const { patient, segmentation, measurements, oaAnalysis, implantCandidates } = activeCase;
  const currentCandidate = selectedCandidate || implantCandidates[0];

  const handleApprove = async () => {
    if (!hasConfirmedCheckbox) return;

    await approveCaseReview(doctorName, notes);
    setIsApprovedLocal(true);

    // Fire clinical celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#0284C7', '#06B6D4', '#10B981', '#F59E0B']
      });
    } catch (err) {
      console.log('Confetti triggered');
    }
  };

  return (
    <div id="doctor-review-view-root" className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Doctor Review & Clinical Sign-Off
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 font-bold border border-blue-200">
                Human-in-the-Loop Protocol
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Audit trail and surgical sign-off for Case {activeCase.id} ({patient.name})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentView('reports')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>View Full Report</span>
          </button>
        </div>
      </div>

      {/* Main Review Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Patient Demographics & AI Segmentation Quality */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              1. Patient & Segmentation Audit
            </h3>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Verified
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-400 block">Patient Name:</span>
                <span className="font-bold text-slate-900">{patient.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Demographics:</span>
                <span className="font-bold text-slate-900">{patient.age}y {patient.sex}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Target Knee:</span>
                <span className="font-bold text-slate-900">{patient.kneeSide} Knee ({patient.scanModality})</span>
              </div>
              <div>
                <span className="text-slate-400 block">MRN:</span>
                <span className="font-mono text-slate-900">{patient.mrn}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-semibold text-slate-700 block">AI Contour Confidence:</span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white p-2 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Femur</span>
                  <span className="font-mono font-bold text-cyan-600">
                    {Math.round(segmentation.femurConfidence * 100)}%
                  </span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Tibia</span>
                  <span className="font-mono font-bold text-emerald-600">
                    {Math.round(segmentation.tibiaConfidence * 100)}%
                  </span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Meniscus</span>
                  <span className="font-mono font-bold text-amber-600">
                    {Math.round(segmentation.medialMeniscusConfidence * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Caliper Measurements & OA Pattern Summary */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              2. Anatomical Caliper Values
            </h3>
            <button
              onClick={() => setCurrentView('measurements')}
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <Sliders className="w-3 h-3" />
              <span>Modify</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Femoral ML Width</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {measurements.femoralWidth} mm
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Femoral AP Depth</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {measurements.femoralAP} mm
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Tibial ML Width</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {measurements.tibialWidth} mm
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Tibial AP Depth</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {measurements.tibialAP} mm
              </span>
            </div>

            <div className="col-span-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-amber-800 font-semibold block">OA Pattern Profile:</span>
                <span className="font-bold text-amber-900">{oaAnalysis.patternCategory}</span>
              </div>
              <span className="text-base font-mono font-black text-amber-800">
                {oaAnalysis.oaPatternAssociationScore}/100
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Pre-Operative Implant Selection Dossier */}
        <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              3. Recommended Implant Component Plan
            </h3>
            <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded">
              Match Score: {currentCandidate.matchScore}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200">
              <span className="text-slate-500 block">Selected Implant:</span>
              <strong className="text-sm font-bold text-blue-900 block">
                {currentCandidate.implant.systemName}
              </strong>
              <span className="text-slate-600 font-mono">
                {currentCandidate.implant.size} ({currentCandidate.implant.componentType})
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Femoral Overhang Margin:</span>
              <strong className="text-sm font-mono font-bold text-slate-900 block">
                {currentCandidate.femoralWidthDelta} mm
              </strong>
              <span className="text-slate-400 text-[10px]">Optimal envelope</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Tibial Coverage Ratio:</span>
              <strong className="text-sm font-mono font-bold text-slate-900 block">
                93.8% Plateau Area
              </strong>
              <span className="text-slate-400 text-[10px]">Cortical rim seated</span>
            </div>
          </div>
        </div>

        {/* Card 4: Doctor Formal Sign-Off Box */}
        <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-[#0B1F3A] p-6 sm:p-8 rounded-3xl text-white shadow-xl space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Attending Surgeon Electronic Sign-Off</h3>
              <p className="text-xs text-slate-300">
                Formal cryptographic confirmation for medical record dossier & surgical templating.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Surgeon Name / MD License</label>
                <input
                  id="input-doctor-name"
                  type="text"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Review Timestamp</label>
                <input
                  type="text"
                  disabled
                  value={`${new Date().toLocaleDateString()} • ${new Date().toLocaleTimeString()}`}
                  className="w-full px-3 py-2 text-xs bg-slate-800/60 border border-slate-700/60 rounded-xl text-slate-400 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Clinical Surgical Notes</label>
              <textarea
                id="input-doctor-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Mandatory Checkbox */}
            <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700 cursor-pointer">
              <input
                id="checkbox-doctor-confirmation"
                type="checkbox"
                checked={hasConfirmedCheckbox}
                onChange={(e) => setHasConfirmedCheckbox(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-cyan-500 focus:ring-cyan-400 cursor-pointer"
              />
              <span className="text-xs text-slate-200 leading-snug">
                I have reviewed and verified the AI-assisted segmentations, quantitative measurements, and
                candidate implant matching for patient <strong>{patient.name}</strong>. I confirm this plan
                meets pre-operative planning standards.
              </span>
            </label>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentView('measurements')}
                  className="px-3 py-2 text-xs text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Edit Measurements</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  id="btn-doctor-approve-sign"
                  onClick={handleApprove}
                  disabled={!hasConfirmedCheckbox}
                  className={`px-6 py-3 rounded-xl font-bold text-xs shadow-lg flex items-center gap-2 transition-all cursor-pointer ${
                    hasConfirmedCheckbox
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white shadow-emerald-500/20 hover:scale-102'
                      : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve & Electronically Sign Dossier</span>
                </button>
              </div>
            </div>

            {isApprovedLocal && (
              <div className="p-4 rounded-xl bg-emerald-900/60 border border-emerald-400/40 text-emerald-200 text-xs flex items-center justify-between animate-in fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Dossier successfully signed and archived to hospital PACS audit log!</span>
                </div>
                <button
                  onClick={() => setCurrentView('reports')}
                  className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center gap-1"
                >
                  <span>Open Final Report</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
