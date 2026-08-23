import { KneeCase, Patient, ImplantSpecification, AnatomicalMeasurements, SegmentationResult, OaAnalysisMetrics, ImplantMatchCandidate, DoctorReviewData, ClinicalObservation, OaIdentificationData } from '../types';
import { generateDefaultOaIdentification } from '../utils/oaIdentificationHelper';

export const DEMO_IMPLANT_DATABASE: ImplantSpecification[] = [
  {
    id: 'IMP-NX-01',
    systemName: 'NexGen LPS-Flex',
    manufacturer: 'Zimmer Biomet',
    componentType: 'Posterior-Stabilized (PS)',
    size: 'Size E (Standard)',
    femoralWidth: 68.2,
    femoralAP: 61.4,
    tibialWidth: 74.0,
    tibialAP: 48.5,
    tibialInsertThickness: 10,
    material: 'CoCrMo Alloy / Highly Crosslinked UHMWPE',
    fixation: 'Cemented (PMMA)',
    bearingType: 'Fixed Bearing',
    thicknessOptionsMm: [9, 10, 12, 14, 17],
    fdaApproved: true
  },
  {
    id: 'IMP-NX-02',
    systemName: 'NexGen LPS-Flex',
    manufacturer: 'Zimmer Biomet',
    componentType: 'Posterior-Stabilized (PS)',
    size: 'Size F (Large)',
    femoralWidth: 72.5,
    femoralAP: 65.1,
    tibialWidth: 78.5,
    tibialAP: 52.0,
    tibialInsertThickness: 12,
    material: 'CoCrMo Alloy / Highly Crosslinked UHMWPE',
    fixation: 'Cemented (PMMA)',
    bearingType: 'Fixed Bearing',
    thicknessOptionsMm: [10, 12, 14, 17, 20],
    fdaApproved: true
  },
  {
    id: 'IMP-TR-01',
    systemName: 'Triathlon CR',
    manufacturer: 'Stryker Orthopaedics',
    componentType: 'Cruciate-Retaining (CR)',
    size: 'Size 5 (Mid-Wide)',
    femoralWidth: 67.5,
    femoralAP: 60.8,
    tibialWidth: 73.2,
    tibialAP: 47.9,
    tibialInsertThickness: 9,
    material: 'Titanium Base / X3 Polyethylene',
    fixation: 'Cementless / Porous Coated',
    bearingType: 'Rotating Platform',
    thicknessOptionsMm: [9, 11, 13, 16],
    fdaApproved: true
  },
  {
    id: 'IMP-TR-02',
    systemName: 'Triathlon CR',
    manufacturer: 'Stryker Orthopaedics',
    componentType: 'Cruciate-Retaining (CR)',
    size: 'Size 6 (Standard)',
    femoralWidth: 70.0,
    femoralAP: 63.2,
    tibialWidth: 75.8,
    tibialAP: 49.6,
    tibialInsertThickness: 11,
    material: 'Titanium Base / X3 Polyethylene',
    fixation: 'Cementless / Porous Coated',
    bearingType: 'Rotating Platform',
    thicknessOptionsMm: [9, 11, 13, 16, 19],
    fdaApproved: true
  },
  {
    id: 'IMP-AT-01',
    systemName: 'Attune Knee System',
    manufacturer: 'DePuy Synthes',
    componentType: 'Posterior-Stabilized (PS)',
    size: 'Size 6 (Anatomic Narrow)',
    femoralWidth: 66.8,
    femoralAP: 62.0,
    tibialWidth: 72.8,
    tibialAP: 48.0,
    tibialInsertThickness: 10,
    material: 'AOX Antioxidant Poly / Titanium Porous Coating',
    fixation: 'Cemented (Low Viscosity)',
    bearingType: 'Fixed Bearing',
    thicknessOptionsMm: [8, 10, 12, 14, 16],
    fdaApproved: true
  },
  {
    id: 'IMP-AT-02',
    systemName: 'Attune Knee System',
    manufacturer: 'DePuy Synthes',
    componentType: 'Posterior-Stabilized (PS)',
    size: 'Size 7 (Standard Anatomic)',
    femoralWidth: 69.5,
    femoralAP: 64.0,
    tibialWidth: 76.0,
    tibialAP: 50.2,
    tibialInsertThickness: 11,
    material: 'AOX Antioxidant Poly / Titanium Porous Coating',
    fixation: 'Cemented (Low Viscosity)',
    bearingType: 'Fixed Bearing',
    thicknessOptionsMm: [8, 10, 12, 14, 16, 18],
    fdaApproved: true
  },
  {
    id: 'IMP-PE-01',
    systemName: 'Persona Personalized Knee',
    manufacturer: 'Zimmer Biomet',
    componentType: 'Cruciate-Retaining (CR)',
    size: 'Size 7 Left Anatomical',
    femoralWidth: 68.0,
    femoralAP: 61.0,
    tibialWidth: 73.8,
    tibialAP: 48.2,
    tibialInsertThickness: 10,
    material: 'Vivacit-E Vitamin E Infused Polyethylene',
    fixation: 'Porous Trabecular Metal',
    bearingType: 'Anatomic Asymmetric Bearing',
    thicknessOptionsMm: [9, 10, 11, 12, 14, 16],
    fdaApproved: true
  },
  {
    id: 'IMP-OX-01',
    systemName: 'Oxford Partial Knee (UKA)',
    manufacturer: 'Zimmer Biomet',
    componentType: 'Unicondylar (UKA)',
    size: 'Medial Med-Small',
    femoralWidth: 38.2,
    femoralAP: 44.5,
    tibialWidth: 32.0,
    tibialAP: 46.0,
    tibialInsertThickness: 4,
    material: 'Zirconium Oxide / Mobile Bearing Poly',
    fixation: 'Cemented',
    bearingType: 'Mobile Bearing Meniscal',
    thicknessOptionsMm: [3, 4, 5, 6, 7, 8],
    fdaApproved: true
  }
];

export const INITIAL_CASES: KneeCase[] = [
  {
    id: 'CASE-8942',
    patient: {
      id: 'PT-8942',
      name: 'Eleanor Vance',
      age: 62,
      sex: 'Female',
      mrn: 'MRN-902148',
      kneeSide: 'Right',
      scanModality: 'MRI',
      scanDate: '2026-08-18',
      status: 'Review Required',
      primaryPhysician: 'Dr. Alistair Ross, MD (Orthopaedic Surgery)',
      clinicalIndication: 'Progressive right knee medial joint pain for 18 months, refractory to conservative physical therapy.',
      notes: 'Weight-bearing MRI reveals severe medial joint space narrowing and medial meniscus posterior horn maceration.'
    },
    scanImageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    scanThumbnailUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80',
    segmentation: {
      femurConfidence: 0.97,
      tibiaConfidence: 0.96,
      medialMeniscusConfidence: 0.89,
      lateralMeniscusConfidence: 0.93,
      articularCartilageConfidence: 0.88,
      overallConfidence: 0.94,
      segmentedAreas: {
        femurAreaMm2: 3240,
        tibiaAreaMm2: 2890,
        medialMeniscusAreaMm2: 142,
        lateralMeniscusAreaMm2: 215
      },
      detectedAnomalies: [
        'Medial meniscus extrusion (>3.2mm)',
        'Subchondral sclerosis at medial tibial plateau',
        'Femoral medial condyle cartilage thinning'
      ]
    },
    measurements: {
      femoralWidth: 68.4,
      femoralAP: 61.2,
      tibialWidth: 73.9,
      tibialAP: 48.6,
      meniscusAnteriorThickness: 3.8,
      meniscusMiddleThickness: 2.1,
      meniscusPosteriorThickness: 1.4,
      meniscusAverageThickness: 2.43,
      medialJointSpaceWidth: 2.1,
      lateralJointSpaceWidth: 5.6,
      femoralCondyleRadiusMedial: 22.4,
      femoralCondyleRadiusLateral: 24.1,
      posteriorTibialSlope: 6.8
    },
    oaAnalysis: {
      oaPatternAssociationScore: 82,
      patternCategory: 'Moderate OA-Associated Pattern',
      klGradeEquivalent: 'Grade 3',
      cartilageWearIndex: 74,
      jointSpaceNarrowingMedialPercent: 62.5,
      jointSpaceNarrowingLateralPercent: 12.0,
      osteophyteIndex: 'Definite',
      referenceComparison: {
        meniscusThicknessPercentile: 14,
        jointSpacePercentile: 18,
        femurTibiaRatio: 0.925
      },
      keyFindings: [
        'Significant medial compartment joint space reduction (2.1 mm vs healthy age-matched reference of 5.2 mm)',
        'Posterior horn meniscus maceration with 1.4 mm residual thickness',
        'Lateral joint space and meniscus preserved within normal standard deviation'
      ],
      oaIdentification: generateDefaultOaIdentification('CASE-8942', 'Eleanor Vance', 'Grade 3', 2.1, 5.6, 2.43)
    },
    implantCandidates: [
      {
        rank: 1,
        implant: DEMO_IMPLANT_DATABASE[6], // Persona Size 7 Left/Right
        matchScore: 94,
        femoralMatchScore: 96,
        tibialMatchScore: 92,
        femoralWidthDelta: -0.4,
        femoralAPDelta: -0.2,
        tibialWidthDelta: -0.1,
        tibialAPDelta: -0.4,
        overhangRisk: 'Low',
        undercoverageRisk: 'Minimal',
        recommendedInsertThickness: 10,
        notes: 'Optimal anatomical condylar match with minimal bone resection required.'
      },
      {
        rank: 2,
        implant: DEMO_IMPLANT_DATABASE[0], // NexGen Size E
        matchScore: 91,
        femoralMatchScore: 93,
        tibialMatchScore: 89,
        femoralWidthDelta: -0.2,
        femoralAPDelta: +0.2,
        tibialWidthDelta: +0.1,
        tibialAPDelta: -0.1,
        overhangRisk: 'Low',
        undercoverageRisk: 'Minimal',
        recommendedInsertThickness: 10,
        notes: 'Balanced flexion-extension gap stability; proven long-term clinical registry history.'
      },
      {
        rank: 3,
        implant: DEMO_IMPLANT_DATABASE[2], // Triathlon Size 5
        matchScore: 87,
        femoralMatchScore: 88,
        tibialMatchScore: 86,
        femoralWidthDelta: -0.9,
        femoralAPDelta: -0.4,
        tibialWidthDelta: -0.7,
        tibialAPDelta: -0.7,
        overhangRisk: 'Low',
        undercoverageRisk: 'Moderate',
        recommendedInsertThickness: 9,
        notes: 'Slight tibial undercoverage (~0.7mm) at posterolateral edge, acceptable within clinical tolerances.'
      }
    ],
    doctorReview: {
      id: 'REV-8942',
      caseId: 'CASE-8942',
      doctorName: 'Dr. Alistair Ross, MD',
      doctorId: 'DOC-1029',
      reviewDate: '2026-08-20',
      segmentationAccepted: true,
      measurementsVerified: true,
      implantPlanApproved: false,
      selectedImplantId: 'IMP-PE-01',
      clinicalNotes: 'AI segmentation verified on coronal and sagittal MRI slices. Measurements match manual caliper verification. Candidate 01 (Persona Size 7) selected for pre-op templating.',
      surgicalApproach: 'Medial parapatellar with computer-assisted navigation alignment',
      status: 'Requires Revision',
      auditTrail: [
        {
          timestamp: '2026-08-18 14:22',
          action: 'Scan Uploaded and AI Pipeline Completed',
          user: 'AI-KneeCare Engine v2.4'
        },
        {
          timestamp: '2026-08-19 09:15',
          action: 'Dr. Ross reviewed segmentation and adjusted medial meniscus contour anchor points',
          user: 'Dr. Alistair Ross, MD'
        },
        {
          timestamp: '2026-08-20 16:40',
          action: 'Requested 3D re-alignment check for posterior slope matching',
          user: 'Dr. Alistair Ross, MD'
        }
      ]
    },
    clinicalObservations: [
      {
        id: 'OBS-8942-01',
        caseId: 'CASE-8942',
        authorName: 'Dr. Alistair Ross, MD',
        authorRole: 'Doctor',
        authorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=160&q=80',
        timestamp: '2026-08-19 11:30',
        category: 'Physical Exam',
        contentHtml: '<p>Patient exhibits pronounced <strong>medial joint line tenderness</strong> upon palpation. Passive ROM restricted to <em>5° to 105°</em> with palpable crepitus throughout terminal extension. Valgus stress testing reveals intact MCL stability, but significant discomfort localized to the medial meniscus root.</p>',
        tags: ['Medial Pain', 'Crepitus', 'ROM Restriction'],
        vitalOrFunctionalScore: 'VAS Pain: 8/10 • ROM: 5°-105°'
      },
      {
        id: 'OBS-8942-02',
        caseId: 'CASE-8942',
        authorName: 'Dr. Elena Rostova, PhD',
        authorRole: 'Researcher',
        timestamp: '2026-08-20 14:15',
        category: 'Subjective Finding',
        contentHtml: '<p>Patient reports severe morning stiffness lasting &gt;45 minutes. Cannot walk more than 2 blocks without an assistive cane. Fails to respond to intra-articular corticosteroid and hyaluronic acid therapy after 6-month trial. <strong>Correlates directly with the AI-detected 62.5% medial joint space reduction and 1.4 mm residual posterior horn meniscus thinning.</strong></p>',
        tags: ['Refractory to Injections', 'Morning Stiffness', 'Gait Impairment'],
        vitalOrFunctionalScore: 'KOOS Pain: 36/100'
      }
    ],
    createdAt: '2026-08-18T14:22:00Z',
    updatedAt: '2026-08-20T16:40:00Z'
  },
  {
    id: 'CASE-4103',
    patient: {
      id: 'PT-4103',
      name: 'Robert Chen',
      age: 58,
      sex: 'Male',
      mrn: 'MRN-783210',
      kneeSide: 'Left',
      scanModality: 'MRI',
      scanDate: '2026-08-21',
      status: 'Completed',
      primaryPhysician: 'Dr. Sarah Lin, MD (Orthopaedics)',
      clinicalIndication: 'Post-traumatic degenerative change following ACL reconstruction 15 years prior.',
      notes: 'Lateral and patellofemoral compartments largely preserved.'
    },
    scanImageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    scanThumbnailUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=300&q=80',
    segmentation: {
      femurConfidence: 0.98,
      tibiaConfidence: 0.97,
      medialMeniscusConfidence: 0.91,
      lateralMeniscusConfidence: 0.95,
      articularCartilageConfidence: 0.92,
      overallConfidence: 0.96,
      segmentedAreas: {
        femurAreaMm2: 3610,
        tibiaAreaMm2: 3120,
        medialMeniscusAreaMm2: 178,
        lateralMeniscusAreaMm2: 245
      },
      detectedAnomalies: ['Mild osteophyte formation at medial margin']
    },
    measurements: {
      femoralWidth: 72.1,
      femoralAP: 64.8,
      tibialWidth: 78.2,
      tibialAP: 51.7,
      meniscusAnteriorThickness: 4.2,
      meniscusMiddleThickness: 3.1,
      meniscusPosteriorThickness: 2.3,
      meniscusAverageThickness: 3.2,
      medialJointSpaceWidth: 3.4,
      lateralJointSpaceWidth: 6.2,
      femoralCondyleRadiusMedial: 23.8,
      femoralCondyleRadiusLateral: 25.4,
      posteriorTibialSlope: 7.2
    },
    oaAnalysis: {
      oaPatternAssociationScore: 56,
      patternCategory: 'Mild OA-Associated Pattern',
      klGradeEquivalent: 'Grade 2',
      cartilageWearIndex: 48,
      jointSpaceNarrowingMedialPercent: 38.0,
      jointSpaceNarrowingLateralPercent: 6.0,
      osteophyteIndex: 'Minimal',
      referenceComparison: {
        meniscusThicknessPercentile: 38,
        jointSpacePercentile: 42,
        femurTibiaRatio: 0.922
      },
      keyFindings: [
        'Moderate medial compartment joint space narrowing',
        'Meniscal substance largely preserved with mild central fraying'
      ],
      oaIdentification: generateDefaultOaIdentification('CASE-4103', 'Robert Chen', 'Grade 2', 3.4, 6.2, 3.2)
    },
    implantCandidates: [
      {
        rank: 1,
        implant: DEMO_IMPLANT_DATABASE[1], // NexGen Size F
        matchScore: 95,
        femoralMatchScore: 96,
        tibialMatchScore: 94,
        femoralWidthDelta: +0.4,
        femoralAPDelta: +0.3,
        tibialWidthDelta: +0.3,
        tibialAPDelta: +0.3,
        overhangRisk: 'Low',
        undercoverageRisk: 'Minimal',
        recommendedInsertThickness: 12,
        notes: 'Excellent match for larger male patient anatomy with balanced cortical contact.'
      },
      {
        rank: 2,
        implant: DEMO_IMPLANT_DATABASE[5], // Attune Size 7
        matchScore: 92,
        femoralMatchScore: 90,
        tibialMatchScore: 94,
        femoralWidthDelta: -2.6,
        femoralAPDelta: -0.8,
        tibialWidthDelta: -2.2,
        tibialAPDelta: -1.5,
        overhangRisk: 'Low',
        undercoverageRisk: 'Moderate',
        recommendedInsertThickness: 11,
        notes: 'Slight narrow aspect ratio; would require minimal bone contouring.'
      },
      {
        rank: 3,
        implant: DEMO_IMPLANT_DATABASE[3], // Triathlon Size 6
        matchScore: 89,
        femoralMatchScore: 88,
        tibialMatchScore: 90,
        femoralWidthDelta: -2.1,
        femoralAPDelta: -1.6,
        tibialWidthDelta: -2.4,
        tibialAPDelta: -2.1,
        overhangRisk: 'Low',
        undercoverageRisk: 'Moderate',
        recommendedInsertThickness: 11,
        notes: 'Alternative CR design if PCL retention is preferred during intra-op assessment.'
      }
    ],
    doctorReview: {
      id: 'REV-4103',
      caseId: 'CASE-4103',
      doctorName: 'Dr. Sarah Lin, MD',
      doctorId: 'DOC-2041',
      reviewDate: '2026-08-21',
      segmentationAccepted: true,
      measurementsVerified: true,
      implantPlanApproved: true,
      selectedImplantId: 'IMP-NX-02',
      clinicalNotes: 'Case verified and pre-operative templating locked. Size F PS component provides best coverage without ML overhang.',
      surgicalApproach: 'Subvastus approach with kinematic alignment',
      status: 'Approved',
      auditTrail: [
        {
          timestamp: '2026-08-21 10:00',
          action: 'Case processed and approved',
          user: 'Dr. Sarah Lin, MD'
        }
      ]
    },
    clinicalObservations: [
      {
        id: 'OBS-4103-01',
        caseId: 'CASE-4103',
        authorName: 'Dr. Sarah Lin, MD',
        authorRole: 'Doctor',
        authorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=160&q=80',
        timestamp: '2026-08-21 09:45',
        category: 'Physical Exam',
        contentHtml: '<p>Lachman test grade 1 laxity consistent with remote ACL reconstruction. Flexion achieved to <em>120°</em> with stable coronal ligament envelope. Mild medial joint line tenderness without effusion.</p>',
        tags: ['Prior ACL Reconstruction', 'Lachman Grade 1', 'Kinematic Alignment Candidate'],
        vitalOrFunctionalScore: 'VAS: 5/10 • ROM: 0°-120°'
      }
    ],
    createdAt: '2026-08-21T09:12:00Z',
    updatedAt: '2026-08-21T10:00:00Z'
  },
  {
    id: 'CASE-7219',
    patient: {
      id: 'PT-7219',
      name: 'Sarah Jenkins',
      age: 49,
      sex: 'Female',
      mrn: 'MRN-554109',
      kneeSide: 'Right',
      scanModality: 'X-Ray',
      scanDate: '2026-08-22',
      status: 'Processing',
      primaryPhysician: 'Dr. Elena Rostova, MD',
      clinicalIndication: 'Weight-bearing knee pain post-marathon training.',
      notes: 'Initial weight-bearing bilateral AP and Rosenberg radiographs.'
    },
    scanImageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    scanThumbnailUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80',
    segmentation: {
      femurConfidence: 0.95,
      tibiaConfidence: 0.94,
      medialMeniscusConfidence: 0.86,
      lateralMeniscusConfidence: 0.90,
      articularCartilageConfidence: 0.85,
      overallConfidence: 0.91,
      segmentedAreas: {
        femurAreaMm2: 3010,
        tibiaAreaMm2: 2680,
        medialMeniscusAreaMm2: 195,
        lateralMeniscusAreaMm2: 230
      },
      detectedAnomalies: ['Mild joint space asymmetry']
    },
    measurements: {
      femoralWidth: 65.2,
      femoralAP: 58.9,
      tibialWidth: 70.8,
      tibialAP: 46.2,
      meniscusAnteriorThickness: 4.6,
      meniscusMiddleThickness: 4.1,
      meniscusPosteriorThickness: 3.5,
      meniscusAverageThickness: 4.06,
      medialJointSpaceWidth: 4.8,
      lateralJointSpaceWidth: 5.9,
      femoralCondyleRadiusMedial: 21.2,
      femoralCondyleRadiusLateral: 22.8,
      posteriorTibialSlope: 5.9
    },
    oaAnalysis: {
      oaPatternAssociationScore: 28,
      patternCategory: 'Preserved / Low OA-Associated Pattern',
      klGradeEquivalent: 'Grade 1',
      cartilageWearIndex: 22,
      jointSpaceNarrowingMedialPercent: 12.0,
      jointSpaceNarrowingLateralPercent: 4.0,
      osteophyteIndex: 'None',
      referenceComparison: {
        meniscusThicknessPercentile: 76,
        jointSpacePercentile: 82,
        femurTibiaRatio: 0.920
      },
      keyFindings: [
        'Well preserved joint space heights across medial and lateral compartments',
        'Meniscus thickness remains in top quartile for demographic cohort'
      ],
      oaIdentification: generateDefaultOaIdentification('CASE-7219', 'Sarah Jenkins', 'Grade 1', 4.8, 5.9, 4.06)
    },
    implantCandidates: [
      {
        rank: 1,
        implant: DEMO_IMPLANT_DATABASE[4], // Attune Size 6 Narrow
        matchScore: 93,
        femoralMatchScore: 94,
        tibialMatchScore: 92,
        femoralWidthDelta: +1.6,
        femoralAPDelta: +3.1,
        tibialWidthDelta: +2.0,
        tibialAPDelta: +1.8,
        overhangRisk: 'Low',
        undercoverageRisk: 'Minimal',
        recommendedInsertThickness: 10,
        notes: 'Conservative management advised prior to considering any arthroplasty candidate matching.'
      }
    ],
    doctorReview: {
      id: 'REV-7219',
      caseId: 'CASE-7219',
      doctorName: 'Dr. Elena Rostova, MD',
      doctorId: 'DOC-3001',
      reviewDate: '2026-08-22',
      segmentationAccepted: true,
      measurementsVerified: true,
      implantPlanApproved: false,
      selectedImplantId: 'IMP-AT-01',
      clinicalNotes: 'Conservative management recommended. Follow up in 6 months.',
      surgicalApproach: 'N/A - Non-operative management',
      status: 'Pending Review',
      auditTrail: [
        {
          timestamp: '2026-08-22 08:30',
          action: 'Scan submitted for analysis',
          user: 'Dr. Elena Rostova, MD'
        }
      ]
    },
    clinicalObservations: [
      {
        id: 'OBS-7219-01',
        caseId: 'CASE-7219',
        authorName: 'Dr. Elena Rostova, MD',
        authorRole: 'Doctor',
        timestamp: '2026-08-22 08:45',
        category: 'Subjective Finding',
        contentHtml: '<p>49-year-old female distance runner with acute onset medial knee ache following 20-mile training run. No mechanical locking or giving way. <strong>Preserved joint space matches radiographic KL Grade 1 finding.</strong> Prescribed PT focusing on hip abductor strengthening and unloaded aquatic conditioning.</p>',
        tags: ['Overuse Syndrome', 'Physical Therapy Protocol', 'Conservative Care'],
        vitalOrFunctionalScore: 'VAS: 4/10 (exertional)'
      }
    ],
    createdAt: '2026-08-22T08:30:00Z',
    updatedAt: '2026-08-22T08:30:00Z'
  }
];

// Population reference data for OA & healthy cohorts (used in Recharts)
export const OA_REFERENCE_POPULATION = [
  { ageGroup: '30-39', healthyMeniscus: 5.2, oaMeniscus: 4.8, patientValue: null, healthyJointSpace: 5.8, oaJointSpace: 4.9 },
  { ageGroup: '40-49', healthyMeniscus: 4.9, oaMeniscus: 4.1, patientValue: null, healthyJointSpace: 5.6, oaJointSpace: 4.2 },
  { ageGroup: '50-59', healthyMeniscus: 4.5, oaMeniscus: 3.4, patientValue: null, healthyJointSpace: 5.3, oaJointSpace: 3.5 },
  { ageGroup: '60-69', healthyMeniscus: 4.2, oaMeniscus: 2.6, patientValue: 2.43, healthyJointSpace: 5.1, oaJointSpace: 2.3 },
  { ageGroup: '70-79', healthyMeniscus: 3.9, oaMeniscus: 2.0, patientValue: null, healthyJointSpace: 4.8, oaJointSpace: 1.8 },
  { ageGroup: '80+', healthyMeniscus: 3.6, oaMeniscus: 1.6, patientValue: null, healthyJointSpace: 4.4, oaJointSpace: 1.4 }
];

export const MENISCUS_THICKNESS_DISTRIBUTION = [
  { zone: 'Anterior Horn', healthyAvg: 4.8, oaCohortAvg: 3.9, activePatient: 3.8, unit: 'mm' },
  { zone: 'Mid-Body', healthyAvg: 4.2, oaCohortAvg: 2.8, activePatient: 2.1, unit: 'mm' },
  { zone: 'Posterior Horn', healthyAvg: 4.0, oaCohortAvg: 2.1, activePatient: 1.4, unit: 'mm' },
  { zone: 'Overall Average', healthyAvg: 4.33, oaCohortAvg: 2.93, activePatient: 2.43, unit: 'mm' }
];

export const JOINT_SPACE_SCATTER_DATA = [
  { age: 34, jointSpace: 5.9, cohort: 'Healthy Reference' },
  { age: 41, jointSpace: 5.7, cohort: 'Healthy Reference' },
  { age: 48, jointSpace: 5.4, cohort: 'Healthy Reference' },
  { age: 52, jointSpace: 5.2, cohort: 'Healthy Reference' },
  { age: 59, jointSpace: 5.0, cohort: 'Healthy Reference' },
  { age: 63, jointSpace: 4.9, cohort: 'Healthy Reference' },
  { age: 71, jointSpace: 4.7, cohort: 'Healthy Reference' },
  { age: 45, jointSpace: 3.8, cohort: 'OA-Associated Cohort' },
  { age: 53, jointSpace: 3.1, cohort: 'OA-Associated Cohort' },
  { age: 58, jointSpace: 2.8, cohort: 'OA-Associated Cohort' },
  { age: 62, jointSpace: 2.1, cohort: 'Active Patient (Eleanor Vance)', isPatient: true },
  { age: 66, jointSpace: 2.3, cohort: 'OA-Associated Cohort' },
  { age: 74, jointSpace: 1.7, cohort: 'OA-Associated Cohort' }
];

// Async mock functions simulating Python / FastAPI REST endpoints
export class MockAiKneeCareService {
  private cases: KneeCase[] = [...INITIAL_CASES];
  private implants: ImplantSpecification[] = [...DEMO_IMPLANT_DATABASE];

  async getPatients(): Promise<Patient[]> {
    await new Promise((r) => setTimeout(r, 150));
    return this.cases.map((c) => c.patient);
  }

  async getCases(): Promise<KneeCase[]> {
    await new Promise((r) => setTimeout(r, 150));
    return this.cases;
  }

  async getCaseById(id: string): Promise<KneeCase | undefined> {
    await new Promise((r) => setTimeout(r, 100));
    return this.cases.find((c) => c.id === id);
  }

  async createNewAnalysisCase(
    patientData: Omit<Patient, 'id' | 'status'>,
    scanFile?: File | string
  ): Promise<KneeCase> {
    await new Promise((r) => setTimeout(r, 300));
    const newId = `CASE-${Math.floor(1000 + Math.random() * 9000)}`;
    const patientId = `PT-${Math.floor(1000 + Math.random() * 9000)}`;

    const newCase: KneeCase = {
      id: newId,
      patient: {
        ...patientData,
        id: patientId,
        status: 'Processing'
      },
      scanImageUrl: typeof scanFile === 'string' && scanFile.startsWith('data:') 
        ? scanFile 
        : 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
      scanThumbnailUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80',
      segmentation: {
        femurConfidence: 0.97,
        tibiaConfidence: 0.96,
        medialMeniscusConfidence: 0.89,
        lateralMeniscusConfidence: 0.92,
        articularCartilageConfidence: 0.88,
        overallConfidence: 0.94,
        segmentedAreas: {
          femurAreaMm2: 3240,
          tibiaAreaMm2: 2890,
          medialMeniscusAreaMm2: 142,
          lateralMeniscusAreaMm2: 215
        },
        detectedAnomalies: [
          'Medial meniscus posterior horn thinning',
          'Subchondral bone remodeling',
          'Joint space reduction medial compartment'
        ]
      },
      measurements: {
        femoralWidth: patientData.sex === 'Male' ? 72.4 : 68.4,
        femoralAP: patientData.sex === 'Male' ? 64.9 : 61.2,
        tibialWidth: patientData.sex === 'Male' ? 78.1 : 73.9,
        tibialAP: patientData.sex === 'Male' ? 51.5 : 48.6,
        meniscusAnteriorThickness: 3.8,
        meniscusMiddleThickness: 2.2,
        meniscusPosteriorThickness: 1.4,
        meniscusAverageThickness: 2.46,
        medialJointSpaceWidth: 2.2,
        lateralJointSpaceWidth: 5.7,
        femoralCondyleRadiusMedial: 22.4,
        femoralCondyleRadiusLateral: 24.1,
        posteriorTibialSlope: 6.8
      },
      oaAnalysis: {
        oaPatternAssociationScore: 82,
        patternCategory: 'Moderate OA-Associated Pattern',
        klGradeEquivalent: 'Grade 3',
        cartilageWearIndex: 74,
        jointSpaceNarrowingMedialPercent: 62.5,
        jointSpaceNarrowingLateralPercent: 12.0,
        osteophyteIndex: 'Definite',
        referenceComparison: {
          meniscusThicknessPercentile: 14,
          jointSpacePercentile: 18,
          femurTibiaRatio: 0.925
        },
        keyFindings: [
          'Significant medial compartment joint space reduction',
          'Posterior horn meniscus maceration with 1.4 mm residual thickness',
          'Lateral joint space and meniscus preserved within standard limits'
        ],
        oaIdentification: generateDefaultOaIdentification(newId, patientData.name, 'Grade 3', 2.2, 5.5, 2.4)
      },
      implantCandidates: [
        {
          rank: 1,
          implant: DEMO_IMPLANT_DATABASE[6], // Persona
          matchScore: 94,
          femoralMatchScore: 96,
          tibialMatchScore: 92,
          femoralWidthDelta: -0.4,
          femoralAPDelta: -0.2,
          tibialWidthDelta: -0.1,
          tibialAPDelta: -0.4,
          overhangRisk: 'Low',
          undercoverageRisk: 'Minimal',
          recommendedInsertThickness: 10,
          notes: 'Optimal anatomical condylar match with minimal bone resection required.'
        },
        {
          rank: 2,
          implant: DEMO_IMPLANT_DATABASE[0], // NexGen Size E
          matchScore: 91,
          femoralMatchScore: 93,
          tibialMatchScore: 89,
          femoralWidthDelta: -0.2,
          femoralAPDelta: +0.2,
          tibialWidthDelta: +0.1,
          tibialAPDelta: -0.1,
          overhangRisk: 'Low',
          undercoverageRisk: 'Minimal',
          recommendedInsertThickness: 10,
          notes: 'Balanced flexion-extension gap stability; proven clinical registry history.'
        },
        {
          rank: 3,
          implant: DEMO_IMPLANT_DATABASE[2], // Triathlon
          matchScore: 87,
          femoralMatchScore: 88,
          tibialMatchScore: 86,
          femoralWidthDelta: -0.9,
          femoralAPDelta: -0.4,
          tibialWidthDelta: -0.7,
          tibialAPDelta: -0.7,
          overhangRisk: 'Low',
          undercoverageRisk: 'Moderate',
          recommendedInsertThickness: 9,
          notes: 'Slight tibial undercoverage (~0.7mm) at posterolateral edge, acceptable within tolerances.'
        }
      ],
      doctorReview: {
        id: `REV-${Math.floor(1000 + Math.random() * 9000)}`,
        caseId: newId,
        doctorName: patientData.primaryPhysician || 'Dr. Alistair Ross, MD',
        doctorId: 'DOC-CURRENT',
        reviewDate: new Date().toISOString().split('T')[0],
        segmentationAccepted: false,
        measurementsVerified: false,
        implantPlanApproved: false,
        selectedImplantId: 'IMP-PE-01',
        clinicalNotes: 'Analysis initiated. Pending human-in-the-loop clinical review.',
        surgicalApproach: 'Medial parapatellar approach',
        status: 'Pending Review',
        auditTrail: [
          {
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
            action: 'Analysis pipeline executed successfully',
            user: 'AI-KneeCare Engine v2.4'
          }
        ]
      },
      clinicalObservations: [
        {
          id: `OBS-${Math.floor(1000 + Math.random() * 9000)}`,
          caseId: newId,
          authorName: patientData.primaryPhysician || 'Dr. Alistair Ross, MD',
          authorRole: 'Doctor',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          category: 'Subjective Finding',
          contentHtml: `<p>Initial scan ingested for ${patientData.name}. Clinical Indication: <em>${patientData.clinicalIndication}</em>. Awaiting radiographic review and correlation with physical exam findings.</p>`,
          tags: ['Intake Note', 'Initial Ingestion'],
          vitalOrFunctionalScore: 'Pending Clinical Exam'
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.cases.unshift(newCase);
    return newCase;
  }

  async updateMeasurements(caseId: string, measurements: AnatomicalMeasurements): Promise<KneeCase> {
    await new Promise((r) => setTimeout(r, 200));
    const targetCase = this.cases.find((c) => c.id === caseId);
    if (!targetCase) throw new Error('Case not found');

    targetCase.measurements = { ...measurements };
    
    // Recalculate implant match scores dynamically
    targetCase.implantCandidates = targetCase.implantCandidates.map((candidate) => {
      const fDelta = Math.abs(candidate.implant.femoralWidth - measurements.femoralWidth);
      const tDelta = Math.abs(candidate.implant.tibialWidth - measurements.tibialWidth);
      const fScore = Math.max(70, Math.round(100 - fDelta * 6));
      const tScore = Math.max(70, Math.round(100 - tDelta * 5));
      const matchScore = Math.round((fScore + tScore) / 2);
      return {
        ...candidate,
        matchScore,
        femoralMatchScore: fScore,
        tibialMatchScore: tScore,
        femoralWidthDelta: Number((candidate.implant.femoralWidth - measurements.femoralWidth).toFixed(1)),
        femoralAPDelta: Number((candidate.implant.femoralAP - measurements.femoralAP).toFixed(1)),
        tibialWidthDelta: Number((candidate.implant.tibialWidth - measurements.tibialWidth).toFixed(1)),
        tibialAPDelta: Number((candidate.implant.tibialAP - measurements.tibialAP).toFixed(1))
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    targetCase.updatedAt = new Date().toISOString();
    return targetCase;
  }

  async saveDoctorReview(caseId: string, review: Partial<DoctorReviewData>): Promise<KneeCase> {
    await new Promise((r) => setTimeout(r, 250));
    const targetCase = this.cases.find((c) => c.id === caseId);
    if (!targetCase) throw new Error('Case not found');

    targetCase.doctorReview = {
      ...targetCase.doctorReview,
      ...review,
      auditTrail: [
        ...targetCase.doctorReview.auditTrail,
        {
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          action: review.status === 'Approved' ? 'Doctor approved analysis & implant candidate' : 'Doctor updated review and clinical notes',
          user: review.doctorName || targetCase.doctorReview.doctorName
        }
      ]
    };

    if (review.status === 'Approved') {
      targetCase.patient.status = 'Approved';
    } else if (review.status === 'Requires Revision') {
      targetCase.patient.status = 'Review Required';
    }

    targetCase.updatedAt = new Date().toISOString();
    return targetCase;
  }

  async getImplantDatabase(): Promise<ImplantSpecification[]> {
    await new Promise((r) => setTimeout(r, 100));
    return this.implants;
  }

  async addClinicalObservation(
    caseId: string,
    observation: Omit<ClinicalObservation, 'id' | 'caseId' | 'timestamp'>
  ): Promise<ClinicalObservation> {
    await new Promise((r) => setTimeout(r, 150));
    const targetCase = this.cases.find((c) => c.id === caseId);
    if (!targetCase) throw new Error('Case not found');

    const newObs: ClinicalObservation = {
      ...observation,
      id: `OBS-${Math.floor(1000 + Math.random() * 9000)}`,
      caseId,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    if (!targetCase.clinicalObservations) {
      targetCase.clinicalObservations = [];
    }
    targetCase.clinicalObservations.unshift(newObs);
    targetCase.updatedAt = new Date().toISOString();
    return newObs;
  }

  async deleteClinicalObservation(caseId: string, observationId: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 150));
    const targetCase = this.cases.find((c) => c.id === caseId);
    if (!targetCase || !targetCase.clinicalObservations) return false;

    targetCase.clinicalObservations = targetCase.clinicalObservations.filter(
      (obs) => obs.id !== observationId
    );
    targetCase.updatedAt = new Date().toISOString();
    return true;
  }

  async addImplant(implant: Omit<ImplantSpecification, 'id'>): Promise<ImplantSpecification> {
    await new Promise((r) => setTimeout(r, 200));
    const newImplant: ImplantSpecification = {
      ...implant,
      id: `IMP-CUSTOM-${Math.floor(100 + Math.random() * 900)}`
    };
    this.implants.push(newImplant);
    return newImplant;
  }

  async deleteImplant(id: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 150));
    this.implants = this.implants.filter((i) => i.id !== id);
    return true;
  }

  async updateOaIdentification(
    caseId: string,
    identificationData: Partial<OaIdentificationData>
  ): Promise<KneeCase> {
    await new Promise((r) => setTimeout(r, 200));
    const targetCase = this.cases.find((c) => c.id === caseId);
    if (!targetCase) throw new Error('Case not found');

    const currentIdent = targetCase.oaAnalysis.oaIdentification || generateDefaultOaIdentification(
      targetCase.id,
      targetCase.patient.name,
      targetCase.oaAnalysis.klGradeEquivalent,
      targetCase.measurements.medialJointSpaceWidth,
      targetCase.measurements.lateralJointSpaceWidth,
      targetCase.measurements.meniscusAverageThickness
    );

    targetCase.oaAnalysis.oaIdentification = {
      ...currentIdent,
      ...identificationData
    };

    if (identificationData.primaryKlGrade) {
      targetCase.oaAnalysis.klGradeEquivalent = identificationData.primaryKlGrade;
    }

    targetCase.updatedAt = new Date().toISOString();
    return targetCase;
  }
}

export const mockAiBackend = new MockAiKneeCareService();
