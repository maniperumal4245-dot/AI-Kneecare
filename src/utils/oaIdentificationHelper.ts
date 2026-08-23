import { OaIdentificationData, OaBiomarkerFeature, OaProgressionPoint } from '../types';

export interface KlGradeReference {
  grade: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4';
  title: string;
  subTitle: string;
  jsnCriteria: string;
  osteophyteCriteria: string;
  sclerosisCriteria: string;
  deformityCriteria: string;
  treatmentSummary: string;
  typicalPrevalence: string;
  color: string;
  badgeBg: string;
  badgeBorder: string;
}

export const KL_GRADE_STANDARDS: KlGradeReference[] = [
  {
    grade: 'Grade 0',
    title: 'Normal / Preserved Joint',
    subTitle: 'No radiographic features of osteoarthritis',
    jsnCriteria: 'Normal joint space width (≥ 5.0 mm)',
    osteophyteCriteria: 'None present',
    sclerosisCriteria: 'Normal subchondral bone density',
    deformityCriteria: 'Anatomical bone contour intact',
    treatmentSummary: 'Routine primary prevention, maintain healthy BMI & joint mobility.',
    typicalPrevalence: 'Standard baseline in asymptomatic adults < 45 yrs',
    color: '#10B981',
    badgeBg: 'bg-emerald-50 text-emerald-800',
    badgeBorder: 'border-emerald-200'
  },
  {
    grade: 'Grade 1',
    title: 'Doubtful OA',
    subTitle: 'Doubtful joint space narrowing, possible osteophytes',
    jsnCriteria: 'Minimal / doubtful narrowing (< 15% reduction vs baseline)',
    osteophyteCriteria: 'Possible minute osteophytic lipping (< 1.5 mm)',
    sclerosisCriteria: 'None or questionable early subchondral remodeling',
    deformityCriteria: 'None',
    treatmentSummary: 'Conservative care, physical therapy, quad strengthening, low-impact exercise.',
    typicalPrevalence: 'Common in runners and active individuals 45–60 yrs',
    color: '#06B6D4',
    badgeBg: 'bg-cyan-50 text-cyan-800',
    badgeBorder: 'border-cyan-200'
  },
  {
    grade: 'Grade 2',
    title: 'Minimal / Mild OA',
    subTitle: 'Definite osteophytes, possible joint space narrowing',
    jsnCriteria: 'Possible mild narrowing (15% – 35% reduction, ~3.5–4.5 mm)',
    osteophyteCriteria: 'Definite osteophytes (2.0 – 3.5 mm) at joint margins',
    sclerosisCriteria: 'Mild subchondral sclerosis evident',
    deformityCriteria: 'None or unimpaired bone shape',
    treatmentSummary: 'Oral NSAIDs/acetaminophen, viscosupplementation, unloader bracing, physical therapy.',
    typicalPrevalence: '~25% of individuals > 55 yrs reporting knee stiffness',
    color: '#F59E0B',
    badgeBg: 'bg-amber-50 text-amber-800',
    badgeBorder: 'border-amber-200'
  },
  {
    grade: 'Grade 3',
    title: 'Moderate OA',
    subTitle: 'Multiple moderate osteophytes, definite joint space narrowing, some sclerosis, possible bone contour deformity',
    jsnCriteria: 'Definite marked narrowing (35% – 70% reduction, ~1.5–3.0 mm)',
    osteophyteCriteria: 'Multiple moderate osteophytes (3.5 – 5.0 mm)',
    sclerosisCriteria: 'Moderate subchondral sclerosis and eburnation',
    deformityCriteria: 'Possible slight deformity of bone contour',
    treatmentSummary: 'Corticosteroid injections, Unicompartmental Knee Arthroplasty (UKA) or TKA pre-op templating.',
    typicalPrevalence: '~38% of surgical referrals presenting with chronic weight-bearing pain',
    color: '#F97316',
    badgeBg: 'bg-orange-50 text-orange-800',
    badgeBorder: 'border-orange-200'
  },
  {
    grade: 'Grade 4',
    title: 'Severe OA',
    subTitle: 'Large osteophytes, marked JSN, severe sclerosis, definite bone contour deformity',
    jsnCriteria: 'Severe / complete collapse (bone-on-bone, < 1.0 mm)',
    osteophyteCriteria: 'Large prominent osteophytes (> 5.0 mm) bridging joint lines',
    sclerosisCriteria: 'Severe extensive sclerosis and subchondral cysts (geodes)',
    deformityCriteria: 'Definite femoral/tibial contour deformity & limb malalignment',
    treatmentSummary: 'Total Knee Arthroplasty (TKA) with surgical reconstruction and computerized navigation.',
    typicalPrevalence: 'End-stage joint degeneration requiring arthroplasty',
    color: '#EF4444',
    badgeBg: 'bg-rose-50 text-rose-800',
    badgeBorder: 'border-rose-200'
  }
];

export function generateDefaultOaIdentification(
  caseId: string,
  patientName: string,
  klGradeStr: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4',
  medialJsnMm: number,
  lateralJsnMm: number,
  meniscusThicknessMm: number
): OaIdentificationData {
  if (klGradeStr === 'Grade 3' || caseId.includes('8942')) {
    return {
      primaryKlGrade: 'Grade 3',
      klConfidence: 0.962,
      oarsiTotalScore: 78,
      compartmentalPhenotype: 'Isolated Medial (Varus)',
      mechanicalAxisAngle: 4.8,
      mechanicalAlignment: 'Varus',
      biomarkers: [
        {
          id: 'bm-jsn-med',
          name: 'Medial Joint Space Narrowing (JSN)',
          anatomicalLocation: 'Medial Tibiofemoral Compartment',
          severityGrade: 'Severe (3)',
          quantitativeValue: `${medialJsnMm || 2.1} mm (-62.5% loss)`,
          oarsiScore: 3,
          confidence: 0.97,
          coordinates: { x: 37, y: 52 },
          description: 'Marked narrowing of medial articular gap compared to healthy normative reference (5.2 mm).',
          clinicalSignificance: 'Direct driver of varus alignment and medial weight-bearing pain during stance phase.',
          category: 'jsn'
        },
        {
          id: 'bm-jsn-lat',
          name: 'Lateral Joint Space (Preserved)',
          anatomicalLocation: 'Lateral Tibiofemoral Compartment',
          severityGrade: 'None (0)',
          quantitativeValue: `${lateralJsnMm || 5.6} mm (Normal)`,
          oarsiScore: 0,
          confidence: 0.98,
          coordinates: { x: 64, y: 50 },
          description: 'Lateral joint clearance remains within standard healthy demographic limits.',
          clinicalSignificance: 'Confirms unicompartmental disease presentation, making patient a prime candidate for partial arthroplasty consideration.',
          category: 'jsn'
        },
        {
          id: 'bm-ost-fem',
          name: 'Medial Femoral Marginal Osteophyte',
          anatomicalLocation: 'Distal Medial Femoral Condyle',
          severityGrade: 'Moderate (2)',
          quantitativeValue: '3.8 mm prominent spur',
          oarsiScore: 2,
          confidence: 0.94,
          coordinates: { x: 30, y: 46 },
          description: 'Definite osteophytic spurring projecting medially from the femoral chondro-osseous border.',
          clinicalSignificance: 'Correlates with chronic mechanical overload and reactive periosteal new bone formation.',
          category: 'osteophyte'
        },
        {
          id: 'bm-scl-tib',
          name: 'Medial Tibial Plateau Subchondral Sclerosis',
          anatomicalLocation: 'Proximal Medial Tibia',
          severityGrade: 'Moderate (2)',
          quantitativeValue: '+380 HU attenuation zone',
          oarsiScore: 2,
          confidence: 0.92,
          coordinates: { x: 38, y: 62 },
          description: 'Dense cortical and trabecular eburnation under the medial articulating surface.',
          clinicalSignificance: 'Indicates loss of shock-absorbing articular cartilage, transmitting bare stresses directly to subchondral bone.',
          category: 'sclerosis'
        },
        {
          id: 'bm-men-ext',
          name: 'Medial Meniscus Extrusion & Maceration',
          anatomicalLocation: 'Medial Meniscus Posterior Horn',
          severityGrade: 'Severe (3)',
          quantitativeValue: '3.4 mm extrusion • 1.4 mm residual thickness',
          oarsiScore: 3,
          confidence: 0.91,
          coordinates: { x: 28, y: 54 },
          description: 'Meniscal body displaced past tibial border with severe posterior horn degradation.',
          clinicalSignificance: 'Loss of hoop stress resistance accelerates condylar cartilage attrition.',
          category: 'meniscus'
        },
        {
          id: 'bm-crt-fem',
          name: 'Medial Condyle Cartilage Loss Gradient',
          anatomicalLocation: 'Weight-Bearing Articular Cartilage',
          severityGrade: 'Severe (3)',
          quantitativeValue: '0.8 mm residual thickness',
          oarsiScore: 3,
          confidence: 0.89,
          coordinates: { x: 42, y: 49 },
          description: 'Extensive full-thickness focal chondral defect over distal medial femoral condyle.',
          clinicalSignificance: 'Primary structural biomarker determining surgical indication for arthroplasty templating.',
          category: 'cartilage'
        }
      ],
      progressionTrajectory: [
        {
          timeframe: 'Baseline',
          months: 0,
          naturalJsnMm: 2.1,
          conservativeJsnMm: 2.1,
          surgicalJsnMm: 2.1,
          naturalPainScore: 7.5,
          conservativePainScore: 7.5,
          surgicalPainScore: 7.5,
          naturalCartilagePct: 26,
          conservativeCartilagePct: 26,
          surgicalCartilagePct: 26
        },
        {
          timeframe: '12 Months',
          months: 12,
          naturalJsnMm: 1.5,
          conservativeJsnMm: 1.9,
          surgicalJsnMm: 9.2,
          naturalPainScore: 8.2,
          conservativePainScore: 5.4,
          surgicalPainScore: 1.8,
          naturalCartilagePct: 18,
          conservativeCartilagePct: 22,
          surgicalCartilagePct: 100
        },
        {
          timeframe: '24 Months',
          months: 24,
          naturalJsnMm: 0.9,
          conservativeJsnMm: 1.5,
          surgicalJsnMm: 9.0,
          naturalPainScore: 9.0,
          conservativePainScore: 6.2,
          surgicalPainScore: 1.2,
          naturalCartilagePct: 9,
          conservativeCartilagePct: 16,
          surgicalCartilagePct: 98
        },
        {
          timeframe: '36 Months',
          months: 36,
          naturalJsnMm: 0.4,
          conservativeJsnMm: 1.1,
          surgicalJsnMm: 8.9,
          naturalPainScore: 9.6,
          conservativePainScore: 7.4,
          surgicalPainScore: 0.8,
          naturalCartilagePct: 2,
          conservativeCartilagePct: 10,
          surgicalCartilagePct: 97
        }
      ],
      surgicalTriage: {
        recommendedPathway: 'Unicompartmental Knee Arthroplasty (UKA)',
        urgency: 'Moderate Priority',
        rationale: 'Isolated medial compartment bone-on-cartilage collapse with preserved lateral joint space, intact ACL/MCL envelopes, and correctable 4.8° varus alignment.',
        clinicalCriteriaMet: [
          'Isolated Medial Compartment KL Grade 3 Degeneration',
          'Lateral Compartment Intact (JSW 5.6 mm, KL Grade 0)',
          'Cruciate & Collateral Ligaments Structurally Preserved',
          'Mechanical Varus Angle < 10° (Measured: 4.8°)',
          'No significant fixed flexion contracture (< 5°)'
        ],
        alternativeOptions: [
          'Total Knee Arthroplasty (TKA) if intra-op lateral/PFJ wear is discovered',
          'High Tibial Osteotomy (HTO) in high-demand active patients',
          'Unloader Orthotic Knee Brace with Hyaluronic Acid serial injections'
        ]
      }
    };
  }

  if (klGradeStr === 'Grade 2' || caseId.includes('4103')) {
    return {
      primaryKlGrade: 'Grade 2',
      klConfidence: 0.948,
      oarsiTotalScore: 52,
      compartmentalPhenotype: 'Isolated Medial (Varus)',
      mechanicalAxisAngle: 2.1,
      mechanicalAlignment: 'Varus',
      biomarkers: [
        {
          id: 'bm-jsn-med',
          name: 'Medial Joint Space Narrowing (JSN)',
          anatomicalLocation: 'Medial Tibiofemoral Compartment',
          severityGrade: 'Mild (1)',
          quantitativeValue: `${medialJsnMm || 3.4} mm (-38.0% loss)`,
          oarsiScore: 1,
          confidence: 0.96,
          coordinates: { x: 37, y: 52 },
          description: 'Mild reduction in medial joint gap compared to age-matched baseline.',
          clinicalSignificance: 'Early symptomatic osteoarthritis amenable to joint-preserving management.',
          category: 'jsn'
        },
        {
          id: 'bm-jsn-lat',
          name: 'Lateral Joint Space (Preserved)',
          anatomicalLocation: 'Lateral Tibiofemoral Compartment',
          severityGrade: 'None (0)',
          quantitativeValue: `${lateralJsnMm || 6.2} mm (Normal)`,
          oarsiScore: 0,
          confidence: 0.98,
          coordinates: { x: 64, y: 50 },
          description: 'Healthy lateral joint clearance intact.',
          clinicalSignificance: 'Normal compartment mechanics.',
          category: 'jsn'
        },
        {
          id: 'bm-ost-med',
          name: 'Definite Marginal Osteophyte',
          anatomicalLocation: 'Medial Tibial Margin',
          severityGrade: 'Mild (1)',
          quantitativeValue: '2.4 mm discrete spur',
          oarsiScore: 1,
          confidence: 0.93,
          coordinates: { x: 33, y: 59 },
          description: 'Small definite osteophyte along medial tibial rim.',
          clinicalSignificance: 'Confirms structural K-L Grade 2 threshold.',
          category: 'osteophyte'
        },
        {
          id: 'bm-men-fray',
          name: 'Meniscal Fraying / Mild Thinning',
          anatomicalLocation: 'Medial Meniscus Mid-Body',
          severityGrade: 'Mild (1)',
          quantitativeValue: '2.3 mm posterior thickness',
          oarsiScore: 1,
          confidence: 0.91,
          coordinates: { x: 30, y: 54 },
          description: 'Mild superficial irregularity without complete hoop extrusion.',
          clinicalSignificance: 'Adequate shock absorption capacity remains.',
          category: 'meniscus'
        }
      ],
      progressionTrajectory: [
        {
          timeframe: 'Baseline',
          months: 0,
          naturalJsnMm: 3.4,
          conservativeJsnMm: 3.4,
          surgicalJsnMm: 3.4,
          naturalPainScore: 5.0,
          conservativePainScore: 5.0,
          surgicalPainScore: 5.0,
          naturalCartilagePct: 62,
          conservativeCartilagePct: 62,
          surgicalCartilagePct: 62
        },
        {
          timeframe: '12 Months',
          months: 12,
          naturalJsnMm: 3.0,
          conservativeJsnMm: 3.3,
          surgicalJsnMm: 9.0,
          naturalPainScore: 5.8,
          conservativePainScore: 2.8,
          surgicalPainScore: 1.0,
          naturalCartilagePct: 54,
          conservativeCartilagePct: 59,
          surgicalCartilagePct: 100
        },
        {
          timeframe: '24 Months',
          months: 24,
          naturalJsnMm: 2.5,
          conservativeJsnMm: 3.1,
          surgicalJsnMm: 8.9,
          naturalPainScore: 6.5,
          conservativePainScore: 3.2,
          surgicalPainScore: 0.9,
          naturalCartilagePct: 45,
          conservativeCartilagePct: 55,
          surgicalCartilagePct: 99
        },
        {
          timeframe: '36 Months',
          months: 36,
          naturalJsnMm: 1.9,
          conservativeJsnMm: 2.8,
          surgicalJsnMm: 8.8,
          naturalPainScore: 7.2,
          conservativePainScore: 3.8,
          surgicalPainScore: 0.8,
          naturalCartilagePct: 35,
          conservativeCartilagePct: 50,
          surgicalCartilagePct: 98
        }
      ],
      surgicalTriage: {
        recommendedPathway: 'Conservative Non-Operative',
        urgency: 'Maintenance Only',
        rationale: 'Mild K-L Grade 2 disease with substantial preserved cartilage volume. Joint preservation protocols indicated prior to any surgical intervention.',
        clinicalCriteriaMet: [
          'Mild Medial JSN (3.4 mm)',
          'No significant bone-on-bone contact',
          'Slight osteophyte formation without gross deformity',
          'Good range of motion (0°-120°)'
        ],
        alternativeOptions: [
          'Platelet-Rich Plasma (PRP) or Hyaluronic Acid intra-articular injections',
          'Physical Therapy targeting kinetic chain and core stabilization',
          'Kinematic Alignment TKA pre-op templating reserved for future milestone'
        ]
      }
    };
  }

  // Default: Grade 1 or Normal
  return {
    primaryKlGrade: klGradeStr || 'Grade 1',
    klConfidence: 0.971,
    oarsiTotalScore: 24,
    compartmentalPhenotype: 'Preserved / Normal',
    mechanicalAxisAngle: 0.5,
    mechanicalAlignment: 'Neutral',
    biomarkers: [
      {
        id: 'bm-jsn-med',
        name: 'Medial Joint Space',
        anatomicalLocation: 'Medial Tibiofemoral Compartment',
        severityGrade: 'None (0)',
        quantitativeValue: `${medialJsnMm || 4.8} mm (Preserved)`,
        oarsiScore: 0,
        confidence: 0.98,
        coordinates: { x: 37, y: 52 },
        description: 'Robust joint space width in upper demographic quartile.',
        clinicalSignificance: 'No structural cartilage depletion.',
        category: 'jsn'
      },
      {
        id: 'bm-jsn-lat',
        name: 'Lateral Joint Space',
        anatomicalLocation: 'Lateral Tibiofemoral Compartment',
        severityGrade: 'None (0)',
        quantitativeValue: `${lateralJsnMm || 5.9} mm (Preserved)`,
        oarsiScore: 0,
        confidence: 0.98,
        coordinates: { x: 64, y: 50 },
        description: 'Normal lateral compartment width.',
        clinicalSignificance: 'Preserved articular cartilage.',
        category: 'jsn'
      },
      {
        id: 'bm-men-norm',
        name: 'Meniscal Morphology',
        anatomicalLocation: 'Bilateral Menisci',
        severityGrade: 'None (0)',
        quantitativeValue: `${meniscusThicknessMm || 4.0} mm average height`,
        oarsiScore: 0,
        confidence: 0.95,
        coordinates: { x: 30, y: 54 },
        description: 'Intact meniscal wedge geometry with no extrusion.',
        clinicalSignificance: 'Normal load dampening intact.',
        category: 'meniscus'
      }
    ],
    progressionTrajectory: [
      {
        timeframe: 'Baseline',
        months: 0,
        naturalJsnMm: 4.8,
        conservativeJsnMm: 4.8,
        surgicalJsnMm: 4.8,
        naturalPainScore: 3.0,
        conservativePainScore: 3.0,
        surgicalPainScore: 3.0,
        naturalCartilagePct: 92,
        conservativeCartilagePct: 92,
        surgicalCartilagePct: 92
      },
      {
        timeframe: '12 Months',
        months: 12,
        naturalJsnMm: 4.7,
        conservativeJsnMm: 4.8,
        surgicalJsnMm: 4.8,
        naturalPainScore: 2.0,
        conservativePainScore: 1.0,
        surgicalPainScore: 1.0,
        naturalCartilagePct: 90,
        conservativeCartilagePct: 92,
        surgicalCartilagePct: 92
      },
      {
        timeframe: '24 Months',
        months: 24,
        naturalJsnMm: 4.6,
        conservativeJsnMm: 4.7,
        surgicalJsnMm: 4.7,
        naturalPainScore: 2.2,
        conservativePainScore: 0.8,
        surgicalPainScore: 0.8,
        naturalCartilagePct: 88,
        conservativeCartilagePct: 91,
        surgicalCartilagePct: 91
      },
      {
        timeframe: '36 Months',
        months: 36,
        naturalJsnMm: 4.5,
        conservativeJsnMm: 4.7,
        surgicalJsnMm: 4.7,
        naturalPainScore: 2.5,
        conservativePainScore: 0.5,
        surgicalPainScore: 0.5,
        naturalCartilagePct: 86,
        conservativeCartilagePct: 90,
        surgicalCartilagePct: 90
      }
    ],
    surgicalTriage: {
      recommendedPathway: 'Conservative Non-Operative',
      urgency: 'Maintenance Only',
      rationale: 'Preserved joint architecture with minimal structural OA risk. Arthroplasty not indicated.',
      clinicalCriteriaMet: [
        'Normal / Preserved Joint Space Width (4.8 mm)',
        'No significant osteophytes or sclerosis',
        'Intact soft tissue and meniscal structures'
      ],
      alternativeOptions: [
        'Activity modification and training load modulation',
        'Physical therapy for hip/quadriceps strengthening'
      ]
    }
  };
}

export function recalculateDynamicOaStaging(params: {
  medialJsnMm: number;
  lateralJsnMm: number;
  osteophyteGrade: number; // 0-3
  sclerosisGrade: number; // 0-3
  boneDeformity: boolean;
  meniscusExtrusionMm: number;
}): {
  calculatedKlGrade: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4';
  calculatedOarsiScore: number;
  phenotype: 'Isolated Medial (Varus)' | 'Isolated Lateral (Valgus)' | 'Bicompartmental (Medial + PFJ)' | 'Tricompartmental' | 'Preserved / Normal';
  surgicalRecommendation: 'Conservative Non-Operative' | 'Unicompartmental Knee Arthroplasty (UKA)' | 'Total Knee Arthroplasty (TKA)' | 'High Tibial Osteotomy (HTO)';
  summaryText: string;
} {
  const { medialJsnMm, lateralJsnMm, osteophyteGrade, sclerosisGrade, boneDeformity, meniscusExtrusionMm } = params;

  // Calculate composite OARSI score (0 - 100)
  let oarsi = 0;
  const jsnMedLoss = Math.max(0, (5.2 - medialJsnMm) / 5.2) * 40;
  const jsnLatLoss = Math.max(0, (5.8 - lateralJsnMm) / 5.8) * 20;
  const ostScore = (osteophyteGrade / 3) * 20;
  const sclScore = (sclerosisGrade / 3) * 10;
  const menScore = Math.min(10, (meniscusExtrusionMm / 4) * 10);
  oarsi = Math.min(100, Math.round(jsnMedLoss + jsnLatLoss + ostScore + sclScore + menScore));

  // Determine K-L Grade
  let kl: 'Grade 0' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4' = 'Grade 0';
  if (medialJsnMm < 1.2 || (boneDeformity && osteophyteGrade >= 2) || (sclerosisGrade === 3 && medialJsnMm < 1.8)) {
    kl = 'Grade 4';
  } else if (medialJsnMm <= 2.5 || (osteophyteGrade >= 2 && medialJsnMm <= 3.2) || sclerosisGrade >= 2) {
    kl = 'Grade 3';
  } else if (osteophyteGrade >= 1 || medialJsnMm <= 4.0 || sclerosisGrade >= 1) {
    kl = 'Grade 2';
  } else if (osteophyteGrade > 0 || medialJsnMm < 4.8) {
    kl = 'Grade 1';
  } else {
    kl = 'Grade 0';
  }

  // Phenotype
  let phenotype: 'Isolated Medial (Varus)' | 'Isolated Lateral (Valgus)' | 'Bicompartmental (Medial + PFJ)' | 'Tricompartmental' | 'Preserved / Normal' = 'Preserved / Normal';
  if (medialJsnMm < 3.0 && lateralJsnMm < 3.5) {
    phenotype = 'Tricompartmental';
  } else if (medialJsnMm < 3.5 && lateralJsnMm >= 4.5) {
    phenotype = 'Isolated Medial (Varus)';
  } else if (lateralJsnMm < 3.5 && medialJsnMm >= 4.5) {
    phenotype = 'Isolated Lateral (Valgus)';
  } else if (medialJsnMm < 4.0) {
    phenotype = 'Bicompartmental (Medial + PFJ)';
  }

  // Surgical Recommendation
  let surg: 'Conservative Non-Operative' | 'Unicompartmental Knee Arthroplasty (UKA)' | 'Total Knee Arthroplasty (TKA)' | 'High Tibial Osteotomy (HTO)' = 'Conservative Non-Operative';
  if (kl === 'Grade 4' || phenotype === 'Tricompartmental') {
    surg = 'Total Knee Arthroplasty (TKA)';
  } else if (kl === 'Grade 3' && phenotype === 'Isolated Medial (Varus)') {
    surg = 'Unicompartmental Knee Arthroplasty (UKA)';
  } else if (kl === 'Grade 3' && phenotype === 'Isolated Lateral (Valgus)') {
    surg = 'Unicompartmental Knee Arthroplasty (UKA)';
  } else if (kl === 'Grade 2' && medialJsnMm <= 3.0) {
    surg = 'High Tibial Osteotomy (HTO)';
  } else {
    surg = 'Conservative Non-Operative';
  }

  const summaryText = `${kl} (${phenotype}) — OARSI Score ${oarsi}/100. Recommended clinical pathway: ${surg}.`;

  return {
    calculatedKlGrade: kl,
    calculatedOarsiScore: oarsi,
    phenotype,
    surgicalRecommendation: surg,
    summaryText
  };
}
