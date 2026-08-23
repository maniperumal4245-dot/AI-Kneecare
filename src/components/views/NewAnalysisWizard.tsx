import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  User,
  Image as ImageIcon,
  UploadCloud,
  Sparkles,
  FileCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Activity,
  Layers,
  ShieldCheck,
  HardDrive
} from 'lucide-react';
import { KneeSide, ScanModality } from '../../types';

export const NewAnalysisWizard: React.FC = () => {
  const { startAiAnalysisPipeline, currentUser } = useKneeCare();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Patient form state
  const [patientName, setPatientName] = useState('Eleanor Vance');
  const [age, setAge] = useState(62);
  const [sex, setSex] = useState<'Female' | 'Male' | 'Other'>('Female');
  const [mrn, setMrn] = useState('MRN-902148');
  const [kneeSide, setKneeSide] = useState<KneeSide>('Right');
  const [clinicalIndication, setClinicalIndication] = useState(
    'Chronic medial knee pain and stiffness with progressive weight-bearing discomfort'
  );

  // Step 2: Imaging Modality
  const [modality, setModality] = useState<ScanModality>('MRI');
  const [sliceThickness, setSliceThickness] = useState('0.5 mm Isotropic');

  // Step 3: Scan Upload
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>(
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80'
  );
  const [isDemoSelected, setIsDemoSelected] = useState<boolean>(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setIsDemoSelected(false);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPreviewImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseDemoScan = () => {
    setIsDemoSelected(true);
    setPatientName('Eleanor Vance');
    setAge(62);
    setSex('Female');
    setKneeSide('Right');
    setModality('MRI');
    setPreviewImage(
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80'
    );
  };

  const handleTriggerAnalysis = async () => {
    await startAiAnalysisPipeline({
      patient: {
        id: `PT-${Math.floor(1000 + Math.random() * 9000)}`,
        name: patientName,
        age,
        sex,
        mrn,
        kneeSide,
        scanModality: modality,
        scanDate: new Date().toISOString().split('T')[0],
        status: 'Processing',
        primaryPhysician: currentUser.name,
        clinicalIndication
      },
      scanImageUrl: previewImage
    });
  };

  return (
    <div id="new-analysis-wizard-root" className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          <Activity className="w-4 h-4" />
          <span>Patient Intake & Medical Imaging Ingestion</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">New Knee Analysis Wizard</h1>
        <p className="text-xs text-slate-500">
          Follow the 4-step intake protocol to run AI segmentation, quantitative measurements, and implant matching.
        </p>

        {/* Stepper Tabs */}
        <div className="pt-4 grid grid-cols-4 gap-2">
          {[
            { step: 1, label: 'Patient Info' },
            { step: 2, label: 'Modality' },
            { step: 3, label: 'Upload Scan' },
            { step: 4, label: 'AI Execution' }
          ].map((s) => (
            <button
              key={s.step}
              onClick={() => setCurrentStep(s.step as any)}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                currentStep === s.step
                  ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold shadow-xs'
                  : currentStep > s.step
                  ? 'bg-emerald-50/60 border-emerald-300 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] font-mono font-bold">STEP 0{s.step}</span>
                {currentStep > s.step && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              <span className="text-xs">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Step Contents */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        {/* STEP 1: Patient Demographics */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 1 — Patient Demographics & Indication
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Patient Full Name</label>
                <input
                  id="input-patient-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Medical Record Number (MRN)</label>
                <input
                  id="input-patient-mrn"
                  type="text"
                  value={mrn}
                  onChange={(e) => setMrn(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Age</label>
                <input
                  id="input-patient-age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Biological Sex</label>
                <select
                  id="select-patient-sex"
                  value={sex}
                  onChange={(e) => setSex(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other / Non-Binary</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Target Knee Side</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['Right', 'Left'] as const).map((side) => (
                    <button
                      key={side}
                      type="button"
                      id={`btn-knee-side-${side.toLowerCase()}`}
                      onClick={() => setKneeSide(side)}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                        kneeSide === side
                          ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {side} Knee
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Clinical Indication & Notes</label>
                <textarea
                  id="input-clinical-indication"
                  rows={2}
                  value={clinicalIndication}
                  onChange={(e) => setClinicalIndication(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Imaging Modality */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 2 — Imaging Modality Selection
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  id: 'MRI' as const,
                  title: 'High-Field MRI',
                  desc: 'Recommended for 3D cartilage thickness & meniscus segmentation.',
                  badge: 'Full AI Suite'
                },
                {
                  id: 'X-Ray' as const,
                  title: 'Weight-Bearing X-Ray',
                  desc: 'AP & Rosenberg views for bone caliper & KL pattern scoring.',
                  badge: 'Supported'
                },
                {
                  id: 'CT' as const,
                  title: 'Orthopaedic CT Scan',
                  desc: 'Sub-millimeter cortical bone surface reconstruction.',
                  badge: 'Supported'
                }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  id={`btn-modality-${item.id.toLowerCase()}`}
                  onClick={() => setModality(item.id)}
                  className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                    modality === item.id
                      ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-md font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-semibold font-mono text-[10px]">
                      {item.badge}
                    </span>
                    {modality === item.id && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 font-normal">{item.desc}</p>
                </button>
              ))}
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1">
              <span className="font-semibold text-slate-700">Scan Resolution Settings:</span>
              <p className="text-slate-500">
                Selected: <strong className="text-slate-900">{modality}</strong> (Isotropic Voxel Calibrated)
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: Scan Upload & Demo Selector */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-900">
                Step 3 — Upload Knee Medical Image
              </h3>
              <button
                type="button"
                id="btn-use-demo-scan"
                onClick={handleUseDemoScan}
                className="text-xs font-bold text-cyan-700 bg-cyan-50 border border-cyan-300 px-3 py-1 rounded-lg hover:bg-cyan-100 flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Use Demo Scan</span>
              </button>
            </div>

            {/* Drag & Drop Upload Box */}
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-8 text-center bg-slate-50/60 transition-colors relative">
              <input
                id="input-file-upload"
                type="file"
                accept="image/*,.dcm"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
              />
              <div className="max-w-sm mx-auto space-y-3 pointer-events-none">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Upload Knee Medical Image (DICOM / JPEG / PNG)
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Drag and drop file here, or click to browse files
                  </p>
                </div>
                <div className="flex justify-center gap-2">
                  <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700">
                    Browse Files
                  </span>
                </div>
              </div>
            </div>

            {/* Preview Strip */}
            {previewImage && (
              <div className="bg-slate-900 rounded-xl p-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={previewImage}
                    alt="Scan Preview"
                    className="w-14 h-14 rounded-lg object-cover border border-slate-700"
                  />
                  <div>
                    <span className="text-xs font-bold text-cyan-300">
                      {isDemoSelected ? 'Standard MRI Demo Scan (Coronal Knee)' : uploadedFile?.name}
                    </span>
                    <p className="text-[11px] text-slate-400">
                      {modality} • {kneeSide} Knee • Calibrated for AI Engine
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400/30">
                  Ready for Ingestion
                </span>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Review & Trigger AI */}
        {currentStep === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 4 — Review & Start AI Analysis Pipeline
            </h3>

            {/* Summary Dossier Card */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-slate-400 block">Patient Name:</span>
                  <span className="font-bold text-slate-900">{patientName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Demographics:</span>
                  <span className="font-bold text-slate-900">{age} yrs, {sex}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Knee Side & Modality:</span>
                  <span className="font-bold text-slate-900">{kneeSide} Knee ({modality})</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Attending Physician:</span>
                  <span className="font-bold text-slate-900">{currentUser.name}</span>
                </div>
              </div>
            </div>

            {/* AI Pipeline Preview List */}
            <div className="bg-slate-900 rounded-2xl p-5 text-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Scheduled AI Pipeline Stages:
                </span>
                <span className="text-[10px] text-slate-400 font-mono">ESTIMATED RUNTIME: 4.5s</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Image CLAHE Contrast Preprocessing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Femur Condyle Contour Segmentation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Tibial Plateau Margin Extraction</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Meniscus Regional Thickness Profile (mm)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  <span>Quantitative OA Pattern Association</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Patient-Specific Implant Matching</span>
                </div>
              </div>
            </div>

            {/* Main Action Trigger */}
            <button
              id="btn-start-ai-analysis-final"
              onClick={handleTriggerAnalysis}
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 hover:from-blue-700 hover:to-cyan-700 text-white font-black text-sm rounded-xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-101"
            >
              <Sparkles className="w-5 h-5 text-cyan-200" />
              <span>Start AI Analysis Pipeline Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((s) => (s - 1) as any)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 && (
            <button
              type="button"
              id="btn-wizard-next-step"
              onClick={() => setCurrentStep((s) => (s + 1) as any)}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
