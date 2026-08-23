import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { AppView } from '../../types';
import { 
  UserCheck, 
  Cpu, 
  Layers, 
  Ruler, 
  Activity, 
  Crosshair, 
  Box, 
  UserCheck2, 
  FileText,
  ChevronRight,
  Info,
  X
} from 'lucide-react';

interface StepDetail {
  stepNumber: string;
  title: string;
  icon: React.ElementType;
  view: AppView;
  shortDesc: string;
  detailedExplanation: string;
  keyOutputs: string[];
}

const WORKFLOW_STEPS: StepDetail[] = [
  {
    stepNumber: '01',
    title: 'Patient & Scan',
    icon: UserCheck,
    view: 'new-analysis',
    shortDesc: 'Patient metadata and DICOM/MRI/X-Ray intake.',
    detailedExplanation: 'Secure ingestion of high-resolution knee DICOM or radiographic image series with anatomical orientation validation (Left/Right) and demographic age/sex calibration.',
    keyOutputs: ['Calibrated DICOM Matrix', 'Patient Coordinate System', 'Scan Modality Tagging']
  },
  {
    stepNumber: '02',
    title: 'Preprocessing',
    icon: Cpu,
    view: 'new-analysis',
    shortDesc: 'Noise filtration and contrast normalization.',
    detailedExplanation: 'Automated bone-to-soft-tissue contrast enhancement, CLAHE adaptive histogram equalization, and spatial resolution re-sampling to isotropic 0.5mm voxels.',
    keyOutputs: ['Noise-Reduced Voxel Map', 'Normalized Intensity Scale', 'Artifact Suppression']
  },
  {
    stepNumber: '03',
    title: 'AI Segmentation',
    icon: Layers,
    view: 'ai-analysis',
    shortDesc: 'Deep anatomical boundary contouring (Femur, Tibia, Menisci).',
    detailedExplanation: 'Multi-scale U-Net / Vision Transformer architecture isolating Distal Femur (97% Conf), Proximal Tibia (96% Conf), and Medial/Lateral Meniscus (89% Conf).',
    keyOutputs: ['Femoral Condyle Mask', 'Tibial Plateau Mask', 'Meniscus Contour Boundaries']
  },
  {
    stepNumber: '04',
    title: 'Measurements',
    icon: Ruler,
    view: 'measurements',
    shortDesc: 'Sub-millimeter quantitative caliper extractions.',
    detailedExplanation: 'Automated extraction of bi-condylar Femoral Width, Femoral AP, Tibial ML/AP width, and Medial Meniscus regional anterior/middle/posterior thickness in millimeters.',
    keyOutputs: ['Femoral Width & AP (mm)', 'Tibial Width & AP (mm)', 'Meniscus Thickness Profile']
  },
  {
    stepNumber: '05',
    title: 'OA Identification',
    icon: Activity,
    view: 'oa-analysis',
    shortDesc: 'AI biomarker identification, K-L staging & 36-mo progression.',
    detailedExplanation: 'Multi-compartmental OA identification detecting JSN, marginal osteophytes, subchondral sclerosis, and meniscal extrusion with automated Kellgren-Lawrence staging and 36-month predictive trajectory modeling.',
    keyOutputs: ['Biomarker Identification Map', 'Kellgren-Lawrence Staging', '36-Month Degenerative Trajectory', 'Surgical Triage Pathway']
  },
  {
    stepNumber: '06',
    title: 'Implant Matching',
    icon: Crosshair,
    view: 'implant-planning',
    shortDesc: 'Multi-system parametric dimensional scoring & candidate ranking.',
    detailedExplanation: 'Multi-parameter Euclidean distance and aspect-ratio matching against industry implant databases (NexGen, Triathlon, Attune, Persona) to rank top size candidates.',
    keyOutputs: ['Ranked Candidates (94%, 91%, 87%)', 'ML/AP Overhang Risk Analysis', 'Insert Thickness Calculation']
  },
  {
    stepNumber: '07',
    title: '3D Planning',
    icon: Box,
    view: '3d-visualization',
    shortDesc: 'Interactive 3D knee model and virtual CAD resection fitting.',
    detailedExplanation: 'Real-time volumetric 3D reconstruction of patient bone contours with virtual resection planes, implant component positioning, and interface gap inspection.',
    keyOutputs: ['Interactive 3D Knee Mesh', 'Virtual Resection Planes', 'Bone-Implant Clearance Check']
  },
  {
    stepNumber: '08',
    title: 'Doctor Review',
    icon: UserCheck2,
    view: 'doctor-review',
    shortDesc: 'Human-in-the-loop verification, contour adjustment, and approval.',
    detailedExplanation: 'Clinical governance interface enabling the attending orthopaedic surgeon to verify AI masks, fine-tune measurement points, input surgical approach notes, and lock approval.',
    keyOutputs: ['Surgeon Caliper Corrections', 'Clinical Surgical Notes', 'Signed Approval Audit Log']
  },
  {
    stepNumber: '09',
    title: 'Final Report',
    icon: FileText,
    view: 'reports',
    shortDesc: 'Comprehensive printable surgical planning dossier.',
    detailedExplanation: 'Generation of a complete, archival-grade clinical decision-support report with embedded segmentation overlays, quantitative metrics, ranked implants, and doctor signatures.',
    keyOutputs: ['Printable Clinical Dossier', 'PDF Export Package', 'PACS Archival Payload']
  }
];

export const WorkflowStepper: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { currentView, setCurrentView } = useKneeCare();
  const [selectedDetail, setSelectedDetail] = useState<StepDetail | null>(null);

  const handleStepClick = (step: StepDetail) => {
    setSelectedDetail(step);
  };

  const handleNavigateToStep = (view: AppView) => {
    setCurrentView(view);
    setSelectedDetail(null);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/90 p-3 shadow-xs" id="workflow-stepper">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            End-to-End AI-KneeCare Workflow Pipeline
          </h3>
        </div>
        <span className="text-[11px] text-slate-500">
          Click any step to inspect technical details or jump to workspace
        </span>
      </div>

      {/* Horizontal Workflow Stepper */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1.5 overflow-x-auto pb-1">
        {WORKFLOW_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = currentView === step.view;

          return (
            <button
              key={step.stepNumber}
              id={`workflow-step-${step.stepNumber}`}
              onClick={() => handleStepClick(step)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg border text-left transition-all relative group cursor-pointer ${
                isActive
                  ? 'bg-blue-50/90 border-blue-500 shadow-xs'
                  : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/90 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {step.stepNumber}
                </span>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-slate-300 hidden md:block" />
                )}
              </div>

              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center mb-1 transition-transform group-hover:scale-105 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 shadow-xs'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>

              <span
                className={`text-[11px] font-bold text-center leading-tight line-clamp-1 ${
                  isActive ? 'text-blue-900 font-semibold' : 'text-slate-800'
                }`}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step Detail Modal / Slideout */}
      {selectedDetail && (
        <div
          id="workflow-step-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-bold">
                  {selectedDetail.stepNumber}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{selectedDetail.title}</h4>
                  <p className="text-xs text-slate-500">{selectedDetail.shortDesc}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedDetail(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
              <p className="font-semibold text-slate-900 mb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-600" />
                Pipeline Execution Details:
              </p>
              <p>{selectedDetail.detailedExplanation}</p>
            </div>

            <div>
              <h5 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Key Pipeline Artifacts & Outputs:
              </h5>
              <ul className="space-y-1.5">
                {selectedDetail.keyOutputs.map((output, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedDetail(null)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                id="btn-navigate-workflow-step"
                onClick={() => handleNavigateToStep(selectedDetail.view)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs flex items-center gap-1.5"
              >
                <span>Open {selectedDetail.title} Workspace</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
