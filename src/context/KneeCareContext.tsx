import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppView, KneeCase, UserRole, ImplantMatchCandidate, AnatomicalMeasurements, DoctorReviewData, ClinicalObservation, OaIdentificationData } from '../types';
import { mockAiBackend, INITIAL_CASES } from '../services/mockAiBackend';
import confetti from 'canvas-confetti';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  department: string;
  hospital: string;
  avatarUrl: string;
}

interface KneeCareContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  currentUser: UserProfile;
  setUserRole: (role: UserRole) => void;
  cases: KneeCase[];
  activeCase: KneeCase;
  setActiveCaseById: (caseId: string) => void;
  selectedCandidate: ImplantMatchCandidate | null;
  setSelectedCandidate: (candidate: ImplantMatchCandidate | null) => void;
  
  // AI Pipeline Execution Simulation
  isProcessing: boolean;
  processingStepIndex: number;
  processingStages: { id: string; label: string; durationMs: number; status: 'waiting' | 'in-progress' | 'completed' }[];
  startAiAnalysisPipeline: (caseData?: Partial<KneeCase>) => Promise<void>;
  
  // Actions
  updateMeasurements: (measurements: AnatomicalMeasurements) => Promise<void>;
  saveDoctorReview: (review: Partial<DoctorReviewData>) => Promise<void>;
  approveCaseReview: (approvedBy: string, notes: string) => Promise<void>;
  updateOaIdentification: (identificationData: Partial<OaIdentificationData>) => Promise<void>;
  addClinicalObservation: (caseId: string, observation: Omit<ClinicalObservation, 'id' | 'caseId' | 'timestamp'>) => Promise<void>;
  deleteClinicalObservation: (caseId: string, observationId: string) => Promise<void>;
  triggerOneClickDemo: () => Promise<void>;
  
  // UI Controls
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  notificationMessage: string | null;
  showNotification: (msg: string) => void;
}

const DEFAULT_USER: UserProfile = {
  name: 'Dr. Alistair Ross, MD',
  email: 'a.ross@ortho-medical.org',
  role: 'Doctor',
  department: 'Orthopaedic & Joint Reconstruction',
  hospital: 'St. Jude Academic Medical Center',
  avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=160&q=80'
};

const PROCESSING_STAGES = [
  { id: 'upload', label: 'Uploading DICOM Medical Scan', durationMs: 400, status: 'waiting' as const },
  { id: 'preprocess', label: 'Image Preprocessing & Contrast Normalization', durationMs: 500, status: 'waiting' as const },
  { id: 'femur', label: 'AI Femur Anatomical Boundary Segmentation (97% Conf)', durationMs: 600, status: 'waiting' as const },
  { id: 'tibia', label: 'AI Tibial Plateau & Margin Segmentation (96% Conf)', durationMs: 550, status: 'waiting' as const },
  { id: 'meniscus', label: 'AI Meniscus Thickness & Extrusion Segmentation (89% Conf)', durationMs: 650, status: 'waiting' as const },
  { id: 'measurement', label: 'Quantitative Anatomical Caliper Measurements (mm)', durationMs: 500, status: 'waiting' as const },
  { id: 'oa', label: 'Quantitative OA-Associated Pattern & KL Equivalence Analysis', durationMs: 550, status: 'waiting' as const },
  { id: 'implant', label: 'Patient-Specific Multi-System Implant Dimensional Matching', durationMs: 600, status: 'waiting' as const },
  { id: 'report', label: 'Generating Clinical Decision-Support Dossier & 3D Model', durationMs: 450, status: 'waiting' as const }
];

const KneeCareContext = createContext<KneeCareContextType | undefined>(undefined);

export const KneeCareProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [cases, setCases] = useState<KneeCase[]>(INITIAL_CASES);
  const [activeCase, setActiveCase] = useState<KneeCase>(INITIAL_CASES[0]);
  const [selectedCandidate, setSelectedCandidate] = useState<ImplantMatchCandidate | null>(
    INITIAL_CASES[0]?.implantCandidates[0] || null
  );
  
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Processing state
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStepIndex, setProcessingStepIndex] = useState<number>(0);
  const [processingStages, setProcessingStages] = useState(PROCESSING_STAGES);

  // Sync candidate whenever active case changes
  useEffect(() => {
    if (activeCase && activeCase.implantCandidates.length > 0) {
      setSelectedCandidate(activeCase.implantCandidates[0]);
    }
  }, [activeCase.id]);

  const showNotification = (msg: string) => {
    setNotificationMessage(msg);
    setTimeout(() => {
      setNotificationMessage(null);
    }, 4500);
  };

  const setUserRole = (role: UserRole) => {
    setCurrentUser((prev) => ({
      ...prev,
      role,
      name: role === 'Doctor' ? 'Dr. Alistair Ross, MD' : role === 'Researcher' ? 'Dr. Elena Rostova, PhD (BioMed)' : 'Admin Michael Vance'
    }));
    showNotification(`Active role switched to: ${role}`);
  };

  const setActiveCaseById = (caseId: string) => {
    const found = cases.find((c) => c.id === caseId);
    if (found) {
      setActiveCase(found);
      setSelectedCandidate(found.implantCandidates[0] || null);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const updateMeasurements = async (measurements: AnatomicalMeasurements) => {
    try {
      const updated = await mockAiBackend.updateMeasurements(activeCase.id, measurements);
      setActiveCase(updated);
      setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setSelectedCandidate(updated.implantCandidates[0] || null);
      showNotification('Measurements recalculated & implant candidates updated.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to update measurements.');
    }
  };

  const saveDoctorReview = async (review: Partial<DoctorReviewData>) => {
    try {
      const updated = await mockAiBackend.saveDoctorReview(activeCase.id, review);
      setActiveCase(updated);
      setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      showNotification('Doctor review and approval status saved successfully.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to save doctor review.');
    }
  };

  const approveCaseReview = async (approvedBy: string, notes: string) => {
    try {
      const updated = await mockAiBackend.saveDoctorReview(activeCase.id, {
        status: 'Approved',
        doctorName: approvedBy || currentUser.name,
        clinicalNotes: notes,
        implantPlanApproved: true,
        segmentationAccepted: true,
        measurementsVerified: true,
        reviewDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
        isApproved: true,
        approvedBy: approvedBy || currentUser.name,
        reviewNotes: notes,
        approvedAt: new Date().toISOString()
      });
      setActiveCase(updated);
      setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      showNotification('Case officially signed off and approved by doctor.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to approve case review.');
    }
  };

  const addClinicalObservation = async (
    caseId: string,
    observation: Omit<ClinicalObservation, 'id' | 'caseId' | 'timestamp'>
  ) => {
    try {
      const newObs = await mockAiBackend.addClinicalObservation(caseId, observation);
      setCases((prev) =>
        prev.map((c) => {
          if (c.id === caseId) {
            const updatedObs = [newObs, ...(c.clinicalObservations || [])];
            return {
              ...c,
              clinicalObservations: updatedObs,
              updatedAt: new Date().toISOString()
            };
          }
          return c;
        })
      );
      if (activeCase.id === caseId) {
        setActiveCase((prev) => ({
          ...prev,
          clinicalObservations: [newObs, ...(prev.clinicalObservations || [])],
          updatedAt: new Date().toISOString()
        }));
      }
      showNotification('Subjective clinical observation appended to patient dossier.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to save observation.');
    }
  };

  const updateOaIdentification = async (identificationData: Partial<OaIdentificationData>) => {
    try {
      const updated = await mockAiBackend.updateOaIdentification(activeCase.id, identificationData);
      setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setActiveCase(updated);
      showNotification('Osteoarthritis (OA) identification & staging updated successfully!');
    } catch (err) {
      console.error(err);
      showNotification('Failed to update OA identification data.');
    }
  };

  const deleteClinicalObservation = async (caseId: string, observationId: string) => {
    try {
      await mockAiBackend.deleteClinicalObservation(caseId, observationId);
      setCases((prev) =>
        prev.map((c) => {
          if (c.id === caseId) {
            return {
              ...c,
              clinicalObservations: (c.clinicalObservations || []).filter((o) => o.id !== observationId),
              updatedAt: new Date().toISOString()
            };
          }
          return c;
        })
      );
      if (activeCase.id === caseId) {
        setActiveCase((prev) => ({
          ...prev,
          clinicalObservations: (prev.clinicalObservations || []).filter((o) => o.id !== observationId),
          updatedAt: new Date().toISOString()
        }));
      }
      showNotification('Clinical observation removed.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete observation.');
    }
  };

  const startAiAnalysisPipeline = async (customPatient?: Partial<KneeCase>) => {
    setIsProcessing(true);
    setProcessingStepIndex(0);
    
    // Reset stage statuses
    const resetStages = PROCESSING_STAGES.map((s, idx) => ({
      ...s,
      status: idx === 0 ? ('in-progress' as const) : ('waiting' as const)
    }));
    setProcessingStages(resetStages);

    for (let i = 0; i < PROCESSING_STAGES.length; i++) {
      setProcessingStepIndex(i);
      setProcessingStages((prev) =>
        prev.map((stage, idx) => {
          if (idx < i) return { ...stage, status: 'completed' as const };
          if (idx === i) return { ...stage, status: 'in-progress' as const };
          return { ...stage, status: 'waiting' as const };
        })
      );
      await new Promise((r) => setTimeout(r, PROCESSING_STAGES[i].durationMs));
    }

    setProcessingStages((prev) => prev.map((s) => ({ ...s, status: 'completed' as const })));

    // Create or use the case
    let targetCase = activeCase;
    if (customPatient) {
      const created = await mockAiBackend.createNewAnalysisCase(
        customPatient.patient || {
          name: 'Eleanor Vance (Demo Scan)',
          age: 62,
          sex: 'Female',
          mrn: 'MRN-902148',
          kneeSide: 'Right',
          scanModality: 'MRI',
          scanDate: new Date().toISOString().split('T')[0],
          primaryPhysician: currentUser.name,
          clinicalIndication: 'Weight-bearing medial compartment pain & stiffness'
        },
        customPatient.scanImageUrl
      );
      setCases((prev) => [created, ...prev]);
      setActiveCase(created);
      targetCase = created;
    }

    setIsProcessing(false);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    showNotification('AI Analysis & Implant Matching Completed Successfully!');
    setCurrentView('ai-analysis');
  };

  const triggerOneClickDemo = async () => {
    showNotification('Loading Demo Case: Eleanor Vance (Right Knee MRI)...');
    await startAiAnalysisPipeline();
  };

  return (
    <KneeCareContext.Provider
      value={{
        currentView,
        setCurrentView,
        currentUser,
        setUserRole,
        cases,
        activeCase,
        setActiveCaseById,
        selectedCandidate,
        setSelectedCandidate,
        isProcessing,
        processingStepIndex,
        processingStages,
        startAiAnalysisPipeline,
        updateMeasurements,
        saveDoctorReview,
        approveCaseReview,
        updateOaIdentification,
        addClinicalObservation,
        deleteClinicalObservation,
        triggerOneClickDemo,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
        notificationMessage,
        showNotification
      }}
    >
      {children}
    </KneeCareContext.Provider>
  );
};

export const useKneeCare = () => {
  const context = useContext(KneeCareContext);
  if (!context) {
    throw new Error('useKneeCare must be used within a KneeCareProvider');
  }
  return context;
};
