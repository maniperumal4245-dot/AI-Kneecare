export type KneeSide = 'Left' | 'Right';
export type ScanModality = 'MRI' | 'X-Ray' | 'CT';
export type CaseStatus = 'Completed' | 'Processing' | 'Review Required' | 'Approved' | 'Draft';
export type UserRole = 'Doctor' | 'Researcher' | 'Admin';

export interface Patient {
  id: string;
  name: string;
  age: number;
  sex: 'Male' | 'Female' | 'Other';
  mrn: string;
  kneeSide: KneeSide;
  scanModality: ScanModality;
  scanDate: string;
  status: CaseStatus;
  primaryPhysician: string;
  clinicalIndication: string;
  notes?: string;
}

export interface AnatomicalMeasurements {
  femoralWidth: number; // in mm
  femoralAP: number; // in mm
  tibialWidth: number; // in mm
  tibialAP: number; // in mm
  meniscusAnteriorThickness: number; // in mm
  meniscusMiddleThickness: number; // in mm
  meniscusPosteriorThickness: number; // in mm
  meniscusAverageThickness: number; // in mm
  medialJointSpaceWidth: number; // in mm
  lateralJointSpaceWidth: number; // in mm
  femoralCondyleRadiusMedial?: number;
  femoralCondyleRadiusLateral?: number;
  posteriorTibialSlope?: number; // degrees
}

export interface SegmentationResult {
  femurConfidence: number; // e.g. 0.97
  tibiaConfidence: number; // e.g. 0.96
  medialMeniscusConfidence: number; // e.g. 0.89
  lateralMeniscusConfidence: number; // e.g. 0.92
  articularCartilageConfidence: number; // e.g. 0.88
  overallConfidence: number;
  segmentedAreas: {
    femurAreaMm2: number;
    tibiaAreaMm2: number;
    medialMeniscusAreaMm2: number;
    lateralMeniscusAreaMm2: number;
  };
  detectedAnomalies: string[];
}

export interface OaBiomarkerFeature {
  id: string;
  name: string;
  anatomicalLocation: string;
  severityGrade: 'None (0)' | 'Mild (1)' | 'Moderate (2)' | 'Severe (3)';
  quantitativeValue: string; // e.g. "2.1 mm (-62.5%)" or ">3.4 mm spur"
  oarsiScore: number; // 0-3
  confidence: number; // 0-1
  coordinates: { x: number; y: number }; // % on scan canvas
  description: string;
  clinicalSignificance: string;
  category: 'jsn' | 'osteophyte' | 'sclerosis' | 'meniscus' | 'cartilage' | 'cyst';
}

export interface OaProgressionPoint {
  timeframe: 'Baseline' | '12 Months' | '24 Months' | '36 Months';
  months: number;
  naturalJsnMm: number;
  conservativeJsnMm: number;
  surgicalJsnMm: number;
  naturalPainScore: number; // 0-10
  conservativePainScore: number;
  surgicalPainScore: number;
  naturalCartilagePct: number; // % remaining
  conservativeCartilagePct: number;
  surgicalCartilagePct: number;
}

export interface OaIdentificationData {
  primaryKlGrade: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4';
  klConfidence: number;
  oarsiTotalScore: number; // out of 100
  compartmentalPhenotype: 'Isolated Medial (Varus)' | 'Isolated Lateral (Valgus)' | 'Bicompartmental (Medial + PFJ)' | 'Tricompartmental' | 'Patellofemoral Predominant' | 'Preserved / Normal';
  mechanicalAxisAngle: number; // degrees, positive for varus, negative for valgus
  mechanicalAlignment: 'Varus' | 'Neutral' | 'Valgus';
  biomarkers: OaBiomarkerFeature[];
  progressionTrajectory: OaProgressionPoint[];
  surgicalTriage: {
    recommendedPathway: 'Conservative Non-Operative' | 'Unicompartmental Knee Arthroplasty (UKA)' | 'Total Knee Arthroplasty (TKA)' | 'High Tibial Osteotomy (HTO)';
    urgency: 'Elective Routine' | 'Moderate Priority' | 'Urgent / Advanced Degeneration' | 'Maintenance Only';
    rationale: string;
    clinicalCriteriaMet: string[];
    alternativeOptions: string[];
  };
  clinicianValidation?: {
    isVerified: boolean;
    verifiedBy?: string;
    verifiedAt?: string;
    adjustedKlGrade?: string;
    clinicianNotes?: string;
  };
}

export interface OaAnalysisMetrics {
  oaPatternAssociationScore: number; // 0 - 100
  patternCategory: 'Mild OA-Associated Pattern' | 'Moderate OA-Associated Pattern' | 'Severe OA-Associated Pattern' | 'Preserved / Low OA-Associated Pattern';
  klGradeEquivalent: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4';
  cartilageWearIndex: number; // 0 - 100
  jointSpaceNarrowingMedialPercent: number; // % reduction
  jointSpaceNarrowingLateralPercent: number; // % reduction
  osteophyteIndex: 'None' | 'Minimal' | 'Definite' | 'Severe';
  referenceComparison: {
    meniscusThicknessPercentile: number; // e.g. 18th percentile
    jointSpacePercentile: number;
    femurTibiaRatio: number;
  };
  keyFindings: string[];
  oaIdentification?: OaIdentificationData;
}

export interface ImplantSpecification {
  id: string;
  systemName: string;
  manufacturer: string;
  componentType: 'Cruciate-Retaining (CR)' | 'Posterior-Stabilized (PS)' | 'Unicondylar (UKA)' | 'Bicruciate-Stabilized';
  size: string;
  femoralWidth: number; // mm
  femoralAP: number; // mm
  tibialWidth: number; // mm
  tibialAP: number; // mm
  tibialInsertThickness: number; // mm
  material: string;
  fixation?: string;
  bearingType?: string;
  thicknessOptionsMm?: number[];
  fdaApproved: boolean;
}

export interface ImplantMatchCandidate {
  rank: number;
  implant: ImplantSpecification;
  matchScore: number; // e.g. 94%
  femoralMatchScore: number;
  tibialMatchScore: number;
  femoralWidthDelta: number; // mm difference from patient
  femoralAPDelta: number; // mm difference
  tibialWidthDelta: number; // mm difference
  tibialAPDelta: number; // mm difference
  overhangRisk: 'Low' | 'Moderate' | 'High';
  undercoverageRisk: 'Minimal' | 'Moderate' | 'High';
  recommendedInsertThickness: number; // mm
  notes: string;
}

export interface DoctorReviewData {
  id: string;
  caseId: string;
  doctorName: string;
  doctorId: string;
  reviewDate: string;
  segmentationAccepted: boolean;
  measurementsVerified: boolean;
  implantPlanApproved: boolean;
  selectedImplantId: string;
  clinicalNotes: string;
  surgicalApproach: string;
  status: 'Approved' | 'Requires Revision' | 'Pending Review';
  auditTrail: {
    timestamp: string;
    action: string;
    user: string;
  }[];
  isApproved?: boolean;
  approvedBy?: string;
  reviewNotes?: string;
  approvedAt?: string;
}

export interface ClinicalObservation {
  id: string;
  caseId: string;
  authorName: string;
  authorRole: UserRole;
  authorAvatar?: string;
  timestamp: string;
  category: 'Subjective Finding' | 'Symptom Progression' | 'Physical Exam' | 'Surgical Indication' | 'Follow-up Note';
  contentHtml: string;
  tags?: string[];
  vitalOrFunctionalScore?: string;
}

export interface KneeCase {
  id: string;
  patient: Patient;
  scanImageUrl: string;
  scanThumbnailUrl: string;
  segmentation: SegmentationResult;
  measurements: AnatomicalMeasurements;
  oaAnalysis: OaAnalysisMetrics;
  implantCandidates: ImplantMatchCandidate[];
  doctorReview: DoctorReviewData;
  clinicalObservations?: ClinicalObservation[];
  createdAt: string;
  updatedAt: string;
}

export type AppView = 
  | 'landing'
  | 'login'
  | 'dashboard'
  | 'patients'
  | 'new-analysis'
  | 'ai-analysis'
  | 'measurements'
  | 'oa-analysis'
  | 'implant-planning'
  | 'implant-database'
  | '3d-visualization'
  | 'virtual-fitting'
  | 'doctor-review'
  | 'reports'
  | 'patient-history'
  | 'settings';
