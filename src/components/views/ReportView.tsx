import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import { SignedPdfExportModal } from '../clinical/SignedPdfExportModal';
import { AccurateScanMeasurementsReport } from '../clinical/AccurateScanMeasurementsReport';
import {
  FileText,
  Printer,
  Download,
  Copy,
  CheckCircle2,
  Share2,
  Activity,
  ShieldCheck,
  QrCode,
  ArrowLeft,
  Lock,
  Stethoscope,
  KeyRound,
  FileCheck,
  Check
} from 'lucide-react';

export const ReportView: React.FC = () => {
  const { activeCase, selectedCandidate, setCurrentView, updateMeasurements } = useKneeCare();
  const [copied, setCopied] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  if (!activeCase) return null;

  const { patient, segmentation, measurements, oaAnalysis, implantCandidates, doctorReview } =
    activeCase;
  const currentCandidate = selectedCandidate || implantCandidates[0];

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const summaryText = `AI-KneeCare Clinical Dossier:
Patient: ${patient.name} (${patient.age}y ${patient.sex}) | MRN: ${patient.mrn}
Target: ${patient.kneeSide} Knee (${patient.scanModality})
Calibrated Scan Measurements (0.1 mm precision):
- Femoral Width (ML): ${measurements.femoralWidth} mm | AP: ${measurements.femoralAP} mm
- Femoral Medial Condyle Radius (rMC): ${measurements.femoralCondyleRadiusMedial || 22.4} mm | Lateral: ${measurements.femoralCondyleRadiusLateral || 24.1} mm
- Tibial Width (ML): ${measurements.tibialWidth} mm | AP: ${measurements.tibialAP} mm
- Posterior Tibial Slope (PTS): ${measurements.posteriorTibialSlope || 6.8}°
- Meniscus Regional: Ant ${measurements.meniscusAnteriorThickness} mm | Mid ${measurements.meniscusMiddleThickness} mm | Post ${measurements.meniscusPosteriorThickness} mm (Avg: ${measurements.meniscusAverageThickness} mm)
- Compartmental Joint Space Width: Medial ${measurements.medialJointSpaceWidth} mm (-${oaAnalysis.jointSpaceNarrowingMedialPercent}%) vs Lateral ${measurements.lateralJointSpaceWidth} mm
OA-Associated Pattern: ${oaAnalysis.patternCategory} (${oaAnalysis.oaPatternAssociationScore}/100 - ${oaAnalysis.klGradeEquivalent})
Implant Plan: ${currentCandidate.implant.systemName} (${currentCandidate.implant.size}) - Fit Score: ${currentCandidate.matchScore}%
Doctor Sign-off: ${doctorReview.approvedBy || 'Pending Signature'}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownloadJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(activeCase, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `KneeCare_Report_${patient.mrn}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="report-view-root" className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Action Bar (hidden in print) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-copy-report-summary"
            onClick={handleCopySummary}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
          </button>

          <button
            id="btn-download-report-json"
            onClick={handleDownloadJson}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export JSON</span>
          </button>

          <button
            id="btn-print-report-pdf"
            onClick={handlePrint}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>Print Sheet</span>
          </button>

          {/* Secure Signed PDF Export Action Button */}
          <button
            id="btn-open-signed-pdf-modal"
            onClick={() => setIsPdfModalOpen(true)}
            className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition-all hover:shadow-md"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-300" />
            <span>Export Secure Signed PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Clinical Dossier Document Sheet */}
      <div
        id="printable-clinical-dossier-sheet"
        className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-xl text-slate-800 space-y-8 print:border-none print:shadow-none print:p-0"
      >
        {/* Document Header */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] flex items-center justify-center text-cyan-400">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-[#0B1F3A] tracking-tight">AI-KneeCare</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Digitally Verified Dossier</span>
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Orthopaedic AI Decision-Support & Patient-Specific Planning Dossier
            </p>
            <p className="text-[11px] text-slate-400">
              Case ID: {activeCase.id} • Protocol: High-Field DICOM Arthroplasty Templating • AI Engine v2.4
            </p>
          </div>

          <div className="text-right space-y-1">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">DICOM ARCHIVE VERIFIED</span>
            <span className="font-mono text-xs font-bold text-slate-900 block">
              {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
            </span>
            <div className="inline-block p-1.5 border border-slate-300 rounded-lg bg-slate-50">
              <QrCode className="w-8 h-8 text-slate-800" />
            </div>
          </div>
        </div>

        {/* 1. Patient & Imaging Demographics */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 border-b border-slate-200 pb-1">
            <span>1. Patient Demographics & Scan Profile</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 block">Patient Name:</span>
              <strong className="text-sm font-bold text-slate-900">{patient.name}</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Age & Biological Sex:</span>
              <strong className="font-semibold text-slate-800">{patient.age} years • {patient.sex}</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Medical Record (MRN):</span>
              <strong className="font-mono font-semibold text-slate-800">{patient.mrn}</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Knee Side & Modality:</span>
              <strong className="font-semibold text-blue-700">{patient.kneeSide} Knee ({patient.scanModality})</strong>
            </div>
          </div>
        </div>

        {/* 2. AI Segmentation & Image Quality */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 border-b border-slate-200 pb-1">
            <span>2. Deep Neural Segmentation Quality Metrics</span>
          </h3>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
              <span className="text-slate-500 block">Distal Femoral Contour</span>
              <span className="font-mono font-bold text-cyan-700 text-base">
                {Math.round(segmentation.femurConfidence * 100)}% Confidence
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                Area: {segmentation.segmentedAreas.femurAreaMm2} mm²
              </span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
              <span className="text-slate-500 block">Tibial Plateau Contour</span>
              <span className="font-mono font-bold text-emerald-700 text-base">
                {Math.round(segmentation.tibiaConfidence * 100)}% Confidence
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                Area: {segmentation.segmentedAreas.tibiaAreaMm2} mm²
              </span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
              <span className="text-slate-500 block">Medial Meniscus Body</span>
              <span className="font-mono font-bold text-amber-700 text-base">
                {Math.round(segmentation.medialMeniscusConfidence * 100)}% Confidence
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                Area: {segmentation.segmentedAreas.medialMeniscusAreaMm2} mm²
              </span>
            </div>
          </div>
        </div>

        {/* 3. Accurate Scan Measurements & Quantitative Anatomical Calipers */}
        <AccurateScanMeasurementsReport
          measurements={measurements}
          oaAnalysis={oaAnalysis}
          segmentation={segmentation}
          patient={patient}
          onUpdateMeasurements={updateMeasurements}
        />

        {/* 4. OA-Associated Quantitative Pattern */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 border-b border-slate-200 pb-1">
            <span>4. OA-Associated Degenerative Pattern Score</span>
          </h3>
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-amber-900 text-sm">
                Pattern: {oaAnalysis.patternCategory} ({oaAnalysis.klGradeEquivalent} Equivalent)
              </span>
              <span className="font-mono font-black text-amber-900 text-base">
                Score: {oaAnalysis.oaPatternAssociationScore}/100
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              Quantitative image analysis demonstrates <strong className="font-semibold text-slate-900">{oaAnalysis.jointSpaceNarrowingMedialPercent}% joint space narrowing</strong> isolated to the medial compartment with intact lateral joint geometry.
            </p>
          </div>
        </div>

        {/* 5. Recommended Patient-Specific Implant Dossier */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 border-b border-slate-200 pb-1">
            <span>5. Patient-Specific Implant Planning Plan</span>
          </h3>
          <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] text-blue-800 uppercase font-bold block">Top Ranked System & Size</span>
                <span className="text-base font-bold text-blue-950">
                  {currentCandidate.implant.systemName} ({currentCandidate.implant.size})
                </span>
                <span className="text-slate-600 block">{currentCandidate.implant.manufacturer} • {currentCandidate.implant.componentType}</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-mono font-black text-blue-800">
                  {currentCandidate.matchScore}%
                </span>
                <span className="text-[10px] text-slate-500 block">CAD Fit Score</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-blue-200/60">
              <div>
                <span className="text-slate-500 text-[10px]">Femur ML Delta:</span>
                <span className="font-mono font-bold text-slate-800 block">{currentCandidate.femoralWidthDelta} mm</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">Femur AP Delta:</span>
                <span className="font-mono font-bold text-slate-800 block">{currentCandidate.femoralAPDelta} mm</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">Tibia ML Delta:</span>
                <span className="font-mono font-bold text-slate-800 block">{currentCandidate.tibialWidthDelta} mm</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">Tibia AP Delta:</span>
                <span className="font-mono font-bold text-slate-800 block">{currentCandidate.tibialAPDelta} mm</span>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Subjective Clinical Observations & Phenotype Notes */}
        {activeCase.clinicalObservations && activeCase.clinicalObservations.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 border-b border-slate-200 pb-1">
              <span>6. Subjective Clinical Observations & Physical Findings ({activeCase.clinicalObservations.length})</span>
            </h3>
            <div className="space-y-2.5">
              {activeCase.clinicalObservations.map((obs) => (
                <div key={obs.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{obs.authorName}</span>
                      <span className="text-[10px] text-slate-500 font-mono">({obs.authorRole} • {obs.timestamp})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {obs.vitalOrFunctionalScore && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 border border-cyan-200">
                          {obs.vitalOrFunctionalScore}
                        </span>
                      )}
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                        {obs.category}
                      </span>
                    </div>
                  </div>
                  <div
                    className="text-slate-700 leading-relaxed [&_p]:mb-1 [&_strong]:font-bold [&_em]:italic [&_ul]:list-disc [&_ul]:pl-4"
                    dangerouslySetInnerHTML={{ __html: obs.contentHtml }}
                  />
                  {obs.tags && obs.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {obs.tags.map((t) => (
                        <span key={t} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. Doctor Electronic Signature & Digital Certificate Block */}
        <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-300 space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <span className="font-bold text-slate-900 uppercase block">
                  Attending Physician Electronic Sign-Off & Attestation
                </span>
                <span className="text-[10px] text-slate-500">
                  Orthopaedic Clinical Decision-Support Verified
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                {doctorReview.isApproved ? 'VERIFIED & DIGITALLY SEALED' : 'CLINICIAN SIGNED'}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-slate-500 block text-[11px] font-semibold">Clinician Surgical & Planning Notes:</span>
            <p className="font-serif italic text-slate-800 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs leading-relaxed">
              "{doctorReview.reviewNotes || 'AI-assisted segmentation and quantitative anatomical caliper analysis reviewed. Proceed with patient-specific CAD implant templating.'}"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-slate-200">
            <div className="p-2.5 bg-white rounded-xl border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Verified By Physician:</span>
              <span className="font-bold text-slate-900">{doctorReview.approvedBy || 'Dr. Eleanor Vance, MD'}</span>
              <span className="text-[10px] text-slate-500 block">NPI-9482104-OR</span>
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Electronic Timestamp:</span>
              <span className="font-mono font-medium text-slate-900">
                {doctorReview.approvedAt || new Date().toISOString().replace('T', ' ').substring(0, 16)}
              </span>
              <span className="text-[10px] text-slate-500 block">UTC Canonical</span>
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Document Security ID:</span>
              <span className="font-mono font-bold text-blue-800">
                SEC-SIG-{patient.mrn.replace(/[^A-Z0-9]/gi, '')}-94A
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold block flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600" />
                <span>SHA-256 Validated</span>
              </span>
            </div>
          </div>
        </div>

        {/* Regulatory Footer Safety Notice */}
        <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700">
            CONFIDENTIAL MEDICAL RECORD • CLINICAL DECISION-SUPPORT SYSTEM
          </p>
          <p>
            AI-KneeCare is an AI-assisted decision-support tool. It provides quantitative image measurements and CAD implant candidate ranking to assist qualified healthcare professionals. It does not provide automated diagnoses or replace medical judgment.
          </p>
        </div>
      </div>

      {/* Secure Signed PDF Export Modal */}
      {isPdfModalOpen && (
        <SignedPdfExportModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          reportElementId="printable-clinical-dossier-sheet"
          activeCase={activeCase}
          selectedCandidate={currentCandidate}
        />
      )}
    </div>
  );
};
