import { LabParameterDefinition, LabOrder } from '../types/laboratory';

export const INITIAL_TEST_CATALOG: LabParameterDefinition[] = [
  // --- Hematology / CBC ---
  {
    id: 'param-hgb',
    name: 'Hemoglobin (Hb)',
    code: 'HGB',
    category: 'Hematology',
    unit: 'g/dL',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 4,
    price: 180,
    description: 'Measures oxygen-carrying protein in erythrocytes to evaluate anemia or polycythemia.',
    deltaThresholdPercent: 20,
    referenceRanges: [
      { gender: 'Male', minAge: 18, maxAge: 120, low: 13.5, high: 17.5, criticalLow: 7.0, criticalHigh: 20.0, displayRange: '13.5 - 17.5 g/dL' },
      { gender: 'Female', minAge: 18, maxAge: 120, low: 12.0, high: 15.5, criticalLow: 7.0, criticalHigh: 20.0, displayRange: '12.0 - 15.5 g/dL' },
      { gender: 'All', minAge: 0, maxAge: 17, low: 11.5, high: 15.0, criticalLow: 7.0, criticalHigh: 20.0, displayRange: '11.5 - 15.0 g/dL' },
    ]
  },
  {
    id: 'param-wbc',
    name: 'Total Leukocyte Count (WBC)',
    code: 'WBC',
    category: 'Hematology',
    unit: '10^3/µL',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 4,
    price: 150,
    description: 'Immune cell count used to detect systemic infection, inflammation, or hematologic disorders.',
    deltaThresholdPercent: 30,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 4.0, high: 11.0, criticalLow: 2.0, criticalHigh: 25.0, displayRange: '4.0 - 11.0 10^3/µL' }
    ]
  },
  {
    id: 'param-plt',
    name: 'Platelet Count',
    code: 'PLT',
    category: 'Hematology',
    unit: '10^3/µL',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 4,
    price: 160,
    description: 'Essential cell fragments for hemostasis and clot formation.',
    deltaThresholdPercent: 30,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 150, high: 450, criticalLow: 50, criticalHigh: 900, displayRange: '150 - 450 10^3/µL' }
    ]
  },

  // --- Biochemistry / Renal (KFT) ---
  {
    id: 'param-creat',
    name: 'Serum Creatinine',
    code: 'CREAT',
    category: 'Renal Function (KFT)',
    unit: 'mg/dL',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    price: 220,
    description: 'Key metric of glomerular filtration rate and kidney functional capacity.',
    deltaThresholdPercent: 25,
    referenceRanges: [
      { gender: 'Male', minAge: 18, maxAge: 120, low: 0.7, high: 1.3, criticalHigh: 4.0, displayRange: '0.7 - 1.3 mg/dL' },
      { gender: 'Female', minAge: 18, maxAge: 120, low: 0.5, high: 1.1, criticalHigh: 4.0, displayRange: '0.5 - 1.1 mg/dL' },
      { gender: 'All', minAge: 0, maxAge: 17, low: 0.3, high: 0.9, criticalHigh: 3.5, displayRange: '0.3 - 0.9 mg/dL' }
    ]
  },
  {
    id: 'param-k',
    name: 'Serum Potassium (K+)',
    code: 'POTAS',
    category: 'Renal Function (KFT)',
    unit: 'mmol/L',
    sampleType: 'Serum (Non-hemolyzed)',
    fastingRequired: false,
    tatHours: 2,
    price: 200,
    description: 'Vital cardiac electrolyte. Critical levels require emergency clinical notification.',
    deltaThresholdPercent: 15,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 3.5, high: 5.1, criticalLow: 2.8, criticalHigh: 6.2, displayRange: '3.5 - 5.1 mmol/L' }
    ]
  },
  {
    id: 'param-bun',
    name: 'Blood Urea Nitrogen (BUN)',
    code: 'BUN',
    category: 'Renal Function (KFT)',
    unit: 'mg/dL',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    price: 190,
    description: 'Metabolic waste product filtered by renal glomeruli.',
    deltaThresholdPercent: 25,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 7.0, high: 20.0, criticalHigh: 60.0, displayRange: '7.0 - 20.0 mg/dL' }
    ]
  },

  // --- Liver Function (LFT) ---
  {
    id: 'param-sgpt',
    name: 'Alanine Aminotransferase (SGPT / ALT)',
    code: 'ALT',
    category: 'Liver Function (LFT)',
    unit: 'U/L',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    price: 220,
    description: 'Hepatocellular enzyme sensitive to acute hepatic injury or medication toxicity.',
    deltaThresholdPercent: 40,
    referenceRanges: [
      { gender: 'Male', minAge: 0, maxAge: 120, low: 10, high: 45, criticalHigh: 300, displayRange: '10 - 45 U/L' },
      { gender: 'Female', minAge: 0, maxAge: 120, low: 7, high: 35, criticalHigh: 250, displayRange: '7 - 35 U/L' }
    ]
  },
  {
    id: 'param-t-bili',
    name: 'Total Bilirubin',
    code: 'TBIL',
    category: 'Liver Function (LFT)',
    unit: 'mg/dL',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    price: 200,
    description: 'Heme degradation product indicating biliary flow, liver processing, or hemolysis.',
    deltaThresholdPercent: 30,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 0.2, high: 1.2, criticalHigh: 12.0, displayRange: '0.2 - 1.2 mg/dL' }
    ]
  },

  // --- Glycemic & Metabolic ---
  {
    id: 'param-glu-fast',
    name: 'Fasting Plasma Glucose (FBS)',
    code: 'GLU_FAST',
    category: 'Glycemic / Metabolic',
    unit: 'mg/dL',
    sampleType: 'Fluoride Plasma',
    fastingRequired: true,
    tatHours: 3,
    price: 150,
    description: 'Basal plasma glucose after 8-10 hour fast. Evaluates diabetes and insulin response.',
    deltaThresholdPercent: 25,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 70, high: 99, criticalLow: 45, criticalHigh: 350, displayRange: '70 - 99 mg/dL' }
    ]
  },
  {
    id: 'param-hba1c',
    name: 'Glycated Hemoglobin (HbA1c)',
    code: 'HBA1C',
    category: 'Glycemic / Metabolic',
    unit: '%',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 4,
    price: 450,
    description: 'Reflects average blood glucose exposure over preceding 90-120 days.',
    deltaThresholdPercent: 15,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 4.0, high: 5.6, criticalHigh: 13.0, displayRange: '< 5.7% (Normal)' }
    ]
  },

  // --- Lipid Profile ---
  {
    id: 'param-chol-tot',
    name: 'Total Cholesterol',
    code: 'CHOL_TOT',
    category: 'Lipid Profile',
    unit: 'mg/dL',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 6,
    price: 240,
    description: 'Total circulating sterols assessing atherosclerotic vascular disease risk.',
    deltaThresholdPercent: 20,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 125, high: 200, criticalHigh: 400, displayRange: '< 200 mg/dL' }
    ]
  },
  {
    id: 'param-ldl',
    name: 'LDL Cholesterol (Calculated)',
    code: 'CHOL_LDL',
    category: 'Lipid Profile',
    unit: 'mg/dL',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 6,
    price: 240,
    description: 'Atherogenic low-density lipoprotein particles.',
    deltaThresholdPercent: 20,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 50, high: 100, criticalHigh: 250, displayRange: '< 100 mg/dL' }
    ]
  },

  // --- Thyroid Profile ---
  {
    id: 'param-tsh',
    name: 'Thyroid Stimulating Hormone (TSH, Ultrasensitive)',
    code: 'TSH',
    category: 'Endocrinology / Thyroid',
    unit: 'µIU/mL',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 6,
    price: 320,
    description: 'Pituitary hormone regulating thyroid hormone secretion and metabolism.',
    deltaThresholdPercent: 35,
    referenceRanges: [
      { gender: 'All', minAge: 0, maxAge: 120, low: 0.45, high: 4.50, criticalLow: 0.05, criticalHigh: 25.0, displayRange: '0.45 - 4.50 µIU/mL' }
    ]
  }
];

export const INITIAL_LAB_ORDERS: LabOrder[] = [
  // 1. STAT Critical Order - Results Entered, Awaiting Verification
  {
    id: 'ORD-2026-8801',
    barcode: 'BC-8801-STAT',
    patientId: 'pat-1',
    patientName: 'Arjun Sharma',
    patientAge: 34,
    patientGender: 'Male',
    patientPhone: '+91 98765 43210',
    patientAbhaId: '91-4412-8921',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Cardiology',
    testPanelNames: ['Renal Function (KFT)', 'Serum Electrolytes'],
    sampleType: 'Venous Blood (Serum SST)',
    priority: 'STAT',
    status: 'results_entered',
    collectionTime: '2026-10-21 09:30 AM',
    receivedTime: '2026-10-21 09:45 AM',
    technicianName: 'Suresh Patil (Senior MLT)',
    clinicalNotes: 'Sudden onset palpitations, fatigue, ECG shows peaked T-waves. RULE OUT HYPERKALEMIA STAT.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: true,
    results: [
      {
        parameterId: 'param-k',
        parameterName: 'Serum Potassium (K+)',
        code: 'POTAS',
        value: 6.8,
        unit: 'mmol/L',
        referenceRangeDisplay: '3.5 - 5.1 mmol/L',
        flag: 'CRITICAL',
        previousValue: 4.4,
        previousDate: '2026-06-05',
        deltaWarning: true,
        deltaChangePercent: 54.5,
        clinicalHint: 'Critical hyperkalemia! Potential life-threatening arrhythmia risk. Immediate physician callback triggered.'
      },
      {
        parameterId: 'param-creat',
        parameterName: 'Serum Creatinine',
        code: 'CREAT',
        value: 1.85,
        unit: 'mg/dL',
        referenceRangeDisplay: '0.7 - 1.3 mg/dL',
        flag: 'HIGH',
        previousValue: 0.95,
        previousDate: '2026-06-05',
        deltaWarning: true,
        deltaChangePercent: 94.7,
        clinicalHint: 'Substantial acute rise in serum creatinine from baseline. Consider acute kidney injury.'
      },
      {
        parameterId: 'param-bun',
        parameterName: 'Blood Urea Nitrogen (BUN)',
        code: 'BUN',
        value: 38.0,
        unit: 'mg/dL',
        referenceRangeDisplay: '7.0 - 20.0 mg/dL',
        flag: 'HIGH',
        previousValue: 14.0,
        previousDate: '2026-06-05',
        deltaWarning: true,
        deltaChangePercent: 171.4,
        clinicalHint: 'Azotemia noted, consistent with prerenal or renal impairment.'
      }
    ]
  },

  // 2. Urgent Order - Sample In Testing (Technician currently running assays)
  {
    id: 'ORD-2026-8802',
    barcode: 'BC-8802-URG',
    patientId: 'pat-2',
    patientName: 'Pooja Sharma',
    patientAge: 29,
    patientGender: 'Female',
    patientPhone: '+91 98111 22334',
    patientAbhaId: '91-3829-1092',
    doctorId: 'doc-5',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Internal Medicine',
    testPanelNames: ['Complete Blood Count (CBC)', 'Glycemic / Metabolic'],
    sampleType: 'Whole Blood (EDTA) + Fluoride',
    priority: 'Urgent',
    status: 'in_testing',
    collectionTime: '2026-10-21 10:00 AM',
    receivedTime: '2026-10-21 10:15 AM',
    technicianName: 'Pooja Rawat (MLT)',
    clinicalNotes: 'Marked lethargy, pallor, cold extremities. Check for acute blood loss or exacerbation of anemia.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: true,
    results: [
      {
        parameterId: 'param-hgb',
        parameterName: 'Hemoglobin (Hb)',
        code: 'HGB',
        value: 8.4,
        unit: 'g/dL',
        referenceRangeDisplay: '12.0 - 15.5 g/dL',
        flag: 'LOW',
        previousValue: 12.8,
        previousDate: '2026-07-14',
        deltaWarning: true,
        deltaChangePercent: -34.4,
        clinicalHint: 'Moderate-to-severe microcytic anemia detected. Acute drop from prior baseline requires clinical review.'
      },
      {
        parameterId: 'param-wbc',
        parameterName: 'Total Leukocyte Count (WBC)',
        code: 'WBC',
        value: 12.8,
        unit: '10^3/µL',
        referenceRangeDisplay: '4.0 - 11.0 10^3/µL',
        flag: 'HIGH',
        previousValue: 6.2,
        previousDate: '2026-07-14',
        deltaWarning: false,
        clinicalHint: 'Mild leukocytosis, may correlate with reactive inflammatory state.'
      },
      {
        parameterId: 'param-plt',
        parameterName: 'Platelet Count',
        code: 'PLT',
        value: 290,
        unit: '10^3/µL',
        referenceRangeDisplay: '150 - 450 10^3/µL',
        flag: 'NORMAL',
        previousValue: 275,
        previousDate: '2026-07-14',
        deltaWarning: false,
        clinicalHint: 'Platelet count is within normal physiologic limits.'
      }
    ]
  },

  // 3. Routine Order - Sample Collected, Awaiting Sample Receiving & Barcode Scan
  {
    id: 'ORD-2026-8803',
    barcode: 'BC-8803-ROUT',
    patientId: 'pat-3',
    patientName: 'Vikramaditya Verma',
    patientAge: 52,
    patientGender: 'Male',
    patientPhone: '+91 99200 48123',
    patientAbhaId: '91-7721-3914',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Mehta',
    doctorSpecialty: 'Dermatology & Allergy',
    testPanelNames: ['Comprehensive Lipid Profile', 'Liver Function (LFT)'],
    sampleType: 'Serum (Yellow Gel Tube SST)',
    priority: 'Routine',
    status: 'sample_collected',
    collectionTime: '2026-10-21 10:45 AM',
    clinicalNotes: 'Annual executive lipid review and baseline transaminases prior to oral medication titration.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: true,
    results: []
  },

  // 4. Routine Order - Verified & Released (Finalized Report Ready for Patient & Doctor)
  {
    id: 'ORD-2026-8804',
    barcode: 'BC-8804-REL',
    patientId: 'pat-1',
    patientName: 'Arjun Sharma',
    patientAge: 34,
    patientGender: 'Male',
    patientPhone: '+91 98765 43210',
    patientAbhaId: '91-4412-8921',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Cardiology',
    testPanelNames: ['Comprehensive Lipid Profile', 'Glycemic / Metabolic'],
    sampleType: 'Serum + Fluoride Plasma',
    priority: 'Routine',
    status: 'released',
    collectionTime: '2026-10-20 08:30 AM',
    receivedTime: '2026-10-20 08:50 AM',
    verifiedTime: '2026-10-20 02:15 PM',
    releasedTime: '2026-10-20 02:20 PM',
    technicianName: 'Suresh Patil (Senior MLT)',
    pathologistName: 'Dr. Meenakshi Iyer, MD (Pathology), DNB',
    pathologistRemarks: 'Borderline elevated LDL cholesterol observed. Fasting blood sugar and HbA1c remain well within healthy metabolic targets. Recommend lifestyle optimization and reassessment in 6 months.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: true,
    results: [
      {
        parameterId: 'param-chol-tot',
        parameterName: 'Total Cholesterol',
        code: 'CHOL_TOT',
        value: 218,
        unit: 'mg/dL',
        referenceRangeDisplay: '< 200 mg/dL',
        flag: 'HIGH',
        previousValue: 210,
        previousDate: '2026-04-12',
        deltaWarning: false,
        clinicalHint: 'Mildly elevated total cholesterol. Dietary modifications recommended.'
      },
      {
        parameterId: 'param-ldl',
        parameterName: 'LDL Cholesterol',
        code: 'CHOL_LDL',
        value: 124,
        unit: 'mg/dL',
        referenceRangeDisplay: '< 100 mg/dL',
        flag: 'HIGH',
        previousValue: 120,
        previousDate: '2026-04-12',
        deltaWarning: false,
        clinicalHint: 'Borderline high LDL. Consider cardiovascular risk score profiling.'
      },
      {
        parameterId: 'param-glu-fast',
        parameterName: 'Fasting Plasma Glucose (FBS)',
        code: 'GLU_FAST',
        value: 88,
        unit: 'mg/dL',
        referenceRangeDisplay: '70 - 99 mg/dL',
        flag: 'NORMAL',
        previousValue: 92,
        previousDate: '2026-04-12',
        deltaWarning: false,
        clinicalHint: 'Healthy fasting blood glucose.'
      },
      {
        parameterId: 'param-hba1c',
        parameterName: 'Glycated Hemoglobin (HbA1c)',
        code: 'HBA1C',
        value: 5.4,
        unit: '%',
        referenceRangeDisplay: '< 5.7%',
        flag: 'NORMAL',
        previousValue: 5.5,
        previousDate: '2026-04-12',
        deltaWarning: false,
        clinicalHint: 'Optimal long-term glycemic regulation.'
      }
    ]
  },

  // 5. Sample Rejected Order (Quality Control / Specimen Failure)
  {
    id: 'ORD-2026-8805',
    barcode: 'BC-8805-REJ',
    patientId: 'pat-4',
    patientName: 'Kavita Nair',
    patientAge: 46,
    patientGender: 'Female',
    patientPhone: '+91 97200 81923',
    doctorId: 'doc-3',
    doctorName: 'Dr. Anand Kulkarni',
    doctorSpecialty: 'Neurology',
    testPanelNames: ['Serum Electrolytes (Na/K/Cl)'],
    sampleType: 'Serum',
    priority: 'Routine',
    status: 'sample_rejected',
    collectionTime: '2026-10-21 08:15 AM',
    receivedTime: '2026-10-21 08:40 AM',
    technicianName: 'Suresh Patil (Senior MLT)',
    rejectionReason: 'hemolyzed',
    rejectionNotes: 'Severe in-vitro hemolysis (Index +++). Red blood cell lysis causes artificial pseudohyperkalemia.',
    recollectionRequested: true,
    clinicalNotes: 'Complaining of muscle cramps. Electrolytes requested.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: false,
    results: []
  },

  // 6. Thyroid Panel - Verified & Released with Amended Demonstration Flag
  {
    id: 'ORD-2026-8806',
    barcode: 'BC-8806-THY',
    patientId: 'pat-2',
    patientName: 'Pooja Sharma',
    patientAge: 29,
    patientGender: 'Female',
    patientPhone: '+91 98111 22334',
    patientAbhaId: '91-3829-1092',
    doctorId: 'doc-5',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Internal Medicine',
    testPanelNames: ['Endocrinology / Thyroid Profile'],
    sampleType: 'Serum (Yellow SST)',
    priority: 'Routine',
    status: 'released',
    isAmended: true,
    amendedReason: 'Dilution rerun verified by secondary chemiluminescence analyzer platform.',
    amendedAt: '2026-10-18 04:30 PM',
    collectionTime: '2026-10-18 09:00 AM',
    receivedTime: '2026-10-18 09:20 AM',
    verifiedTime: '2026-10-18 04:20 PM',
    releasedTime: '2026-10-18 04:35 PM',
    technicianName: 'Pooja Rawat (MLT)',
    pathologistName: 'Dr. Meenakshi Iyer, MD (Pathology), DNB',
    pathologistRemarks: 'Ultrasensitive TSH within expected euthyroid reference interval.',
    labFacilityName: 'Prancura Central NABL Diagnostic Laboratory',
    accreditationNumber: 'NABL-MED-2026-0914',
    sharedWithPatient: true,
    results: [
      {
        parameterId: 'param-tsh',
        parameterName: 'Thyroid Stimulating Hormone (TSH)',
        code: 'TSH',
        value: 2.15,
        unit: 'µIU/mL',
        referenceRangeDisplay: '0.45 - 4.50 µIU/mL',
        flag: 'NORMAL',
        previousValue: 2.30,
        previousDate: '2025-11-20',
        deltaWarning: false,
        clinicalHint: 'Normal thyroid axis function.'
      }
    ]
  }
];

export const MOCK_REPEAT_TRENDS = {
  hba1c: [
    { date: '2025-06-10', value: 6.1, flag: 'HIGH' },
    { date: '2025-10-15', value: 5.8, flag: 'HIGH' },
    { date: '2026-04-12', value: 5.5, flag: 'NORMAL' },
    { date: '2026-10-20', value: 5.4, flag: 'NORMAL' }
  ],
  cholesterol: [
    { date: '2025-06-10', value: 235, flag: 'HIGH' },
    { date: '2025-10-15', value: 228, flag: 'HIGH' },
    { date: '2026-04-12', value: 210, flag: 'HIGH' },
    { date: '2026-10-20', value: 218, flag: 'HIGH' }
  ],
  hemoglobin: [
    { date: '2025-06-10', value: 14.1, flag: 'NORMAL' },
    { date: '2025-10-15', value: 14.4, flag: 'NORMAL' },
    { date: '2026-04-12', value: 14.2, flag: 'NORMAL' },
    { date: '2026-10-21', value: 14.5, flag: 'NORMAL' }
  ]
};

// --- DEFAULT LAB USERS ---
export const DEFAULT_LAB_USER: import('../types/laboratory').LabUser = {
  id: 'lab-user-01',
  name: 'Dr. Meenakshi Iyer, MD',
  email: 'pathology.head@prancura.health',
  phone: '+91 98220 91823',
  role: 'Chief Pathologist',
  facilityName: 'Prancura Central NABL Diagnostic Laboratory',
  licenseNo: 'MCI-PATH-2008-3921',
  nablAccreditationNo: 'NABL-MED-2026-0914',
  avatar: 'https://images.unsplash.com/photo-1594824813583-05452f4ce2fa?auto=format&fit=crop&q=80&w=300',
  verificationStatus: 'verified'
};

// --- HEALTH PACKAGES & PRICING ---
export const INITIAL_LAB_PACKAGES: import('../types/laboratory').LabPackage[] = [
  {
    id: 'pkg-full-body-gold',
    title: 'Comprehensive Executive Full Body Health Check',
    subtitle: '78 Essential Diagnostic Parameters Covering Vital Organs',
    category: 'Full Body',
    testCount: 78,
    testsIncluded: ['Complete Blood Count (CBC)', 'Liver Function Tests (LFT)', 'Kidney Function Tests (KFT)', 'Lipid Profile', 'Fasting Blood Sugar (FBS)', 'HbA1c Glycated Hemoglobin', 'Thyroid Profile (TSH, T3, T4)', 'Urinalysis Complete'],
    price: 1499,
    originalPrice: 3800,
    discountPercent: 60,
    fastingRequired: true,
    fastingHours: 10,
    tatHours: 12,
    homeCollectionEligible: true,
    sampleTypes: ['Venous Blood (Serum & EDTA)', 'Spot Urine'],
    popularBadge: 'Best Value • 60% OFF',
    description: 'Gold-standard annual wellness checkup designed to screen for silent metabolic disorders, liver/kidney strain, cholesterol plaques, and thyroid imbalances.'
  },
  {
    id: 'pkg-cardiac-advance',
    title: 'Advanced Heart Health & Atherosclerosis Panel',
    subtitle: 'Comprehensive Lipid, Cardiac Markers & Metabolic Profile',
    category: 'Cardiac',
    testCount: 32,
    testsIncluded: ['Extended Lipid Profile (ApoA1, ApoB, Lp-a)', 'High-Sensitivity CRP (hs-CRP)', 'Serum Homocysteine', 'Serum Electrolytes (Na/K/Cl)', 'HbA1c Glycated Hemoglobin', 'Serum Creatinine & eGFR'],
    price: 2199,
    originalPrice: 4800,
    discountPercent: 54,
    fastingRequired: true,
    fastingHours: 12,
    tatHours: 8,
    homeCollectionEligible: true,
    sampleTypes: ['Venous Blood (Serum SST)'],
    popularBadge: 'Cardiologist Recommended',
    description: 'In-depth cardiovascular stratification panel identifying subclinical vascular inflammation, atherogenic dyslipidemia, and thrombosis risks.'
  },
  {
    id: 'pkg-diabetic-care',
    title: 'Diabetes & Renal Protective Surveillance Package',
    subtitle: 'Glycemic Control, Microalbuminuria & Kidney Markers',
    category: 'Diabetes & Renal',
    testCount: 24,
    testsIncluded: ['Fasting & Post-Prandial Blood Glucose', 'HbA1c & Estimated Average Glucose', 'Urine Microalbumin to Creatinine Ratio (ACR)', 'Serum Creatinine & BUN', 'Electrolyte Panel', 'Uric Acid'],
    price: 899,
    originalPrice: 2200,
    discountPercent: 59,
    fastingRequired: true,
    fastingHours: 8,
    tatHours: 6,
    homeCollectionEligible: true,
    sampleTypes: ['Fluoride Plasma', 'Whole Blood (EDTA)', 'Early Morning Urine'],
    popularBadge: 'Quarterly Essential',
    description: 'Essential quarterly monitoring panel for individuals with pre-diabetes or type 2 diabetes to preserve renal glomeruli and detect microvascular changes early.'
  },
  {
    id: 'pkg-women-wellness',
    title: 'Complete Women Wellness & Hormonal Profile',
    subtitle: 'PCOS Screening, Anemia Markers, Thyroid & Vitamin D/B12',
    category: 'Women Wellness',
    testCount: 46,
    testsIncluded: ['CBC with Ferritin & Iron Studies', 'Thyroid Profile (TSH/T3/T4)', 'Vitamin D3 & Vitamin B12', 'Serum Prolactin', 'LH / FSH Ratio', 'Fasting Blood Glucose', 'Calcium & Alkaline Phosphatase'],
    price: 1899,
    originalPrice: 4200,
    discountPercent: 55,
    fastingRequired: true,
    fastingHours: 10,
    tatHours: 12,
    homeCollectionEligible: true,
    sampleTypes: ['Venous Blood (Serum & EDTA)'],
    popularBadge: 'Top Pick for Women',
    description: 'Tailored specifically for female hormonal equilibrium, fatigue screening, bone mineralization density, and polycystic ovarian health.'
  },
  {
    id: 'pkg-senior-citizen',
    title: 'Senior Citizen Vital Care Package (Male & Female)',
    subtitle: 'Geriatric Health, Bone Health, PSA/CA-125 & Cardiac Defense',
    category: 'Senior Citizen',
    testCount: 65,
    testsIncluded: ['Complete Hemogram', 'Arthritis & Uric Acid Profile', 'Calcium, Phosphorus & Vit D3', 'PSA (for Males) / CA-125 (for Females)', 'Liver & Kidney Complete', 'Cardio-Lipid Panel', 'Stool Occult Blood (FIT)'],
    price: 2499,
    originalPrice: 5500,
    discountPercent: 54,
    fastingRequired: true,
    fastingHours: 10,
    tatHours: 16,
    homeCollectionEligible: true,
    sampleTypes: ['Serum', 'EDTA Blood', 'Spot Urine'],
    popularBadge: 'Free Home Sample Pickup',
    description: 'Specialized geriatric diagnostic battery designed to preserve mobility, detect occult gastrointestinal bleeding, evaluate prostate/pelvic health, and optimize medication tolerability.'
  }
];

// --- APPOINTMENTS & PHLEBOTOMY SCHEDULING ---
export const INITIAL_LAB_APPOINTMENTS: import('../types/laboratory').LabAppointment[] = [
  {
    id: 'apt-lab-301',
    bookingRef: 'PRAN-LAB-301',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    patientAge: 34,
    patientGender: 'Male',
    patientPhone: '+91 98765 43210',
    patientAddress: 'Flat 402, Green Glen Residency, Sector 45',
    patientPincode: '110045',
    type: 'home_collection',
    slotDate: '2026-10-22',
    timeSlot: '07:30 AM - 08:30 AM',
    packageOrTestNames: ['Comprehensive Executive Full Body Health Check'],
    sampleType: 'Whole Blood + Fasting Fluoride + Urine',
    phlebotomistName: 'Ramesh Chander (Certified Phlebotomist)',
    phlebotomistPhone: '+91 98110 55432',
    status: 'phlebotomist_assigned',
    paymentStatus: 'paid',
    totalFee: 1499,
    specialInstructions: 'Ring bell on arrival. Patient will observe 10 hours overnight fasting.'
  },
  {
    id: 'apt-lab-302',
    bookingRef: 'PRAN-LAB-302',
    patientId: 'pat-102',
    patientName: 'Pooja Sharma',
    patientAge: 29,
    patientGender: 'Female',
    patientPhone: '+91 98111 22334',
    type: 'center_visit',
    slotDate: '2026-10-21',
    timeSlot: '11:15 AM - 11:45 AM',
    packageOrTestNames: ['Complete Women Wellness & Hormonal Profile'],
    sampleType: 'Serum + EDTA',
    status: 'sample_collected',
    paymentStatus: 'paid',
    totalFee: 1899,
    specialInstructions: 'Walk-in phlebotomy station Booth #2.'
  },
  {
    id: 'apt-lab-303',
    bookingRef: 'PRAN-LAB-303',
    patientId: 'pat-103',
    patientName: 'Kavita Nair',
    patientAge: 46,
    patientGender: 'Female',
    patientPhone: '+91 97200 81923',
    patientAddress: 'B-12, Palm Meadows, Greater Kailash II',
    patientPincode: '110048',
    type: 'home_collection',
    slotDate: '2026-10-21',
    timeSlot: '08:00 AM - 09:00 AM',
    packageOrTestNames: ['Diabetes & Renal Protective Surveillance Package'],
    sampleType: 'Venous Blood',
    phlebotomistName: 'Ramesh Chander (Certified Phlebotomist)',
    phlebotomistPhone: '+91 98110 55432',
    status: 'completed',
    paymentStatus: 'paid',
    totalFee: 899,
    specialInstructions: 'Specimen delivered to central intake room.'
  },
  {
    id: 'apt-lab-304',
    bookingRef: 'PRAN-LAB-304',
    patientId: 'pat-104',
    patientName: 'Sanjay Aggarwal',
    patientAge: 58,
    patientGender: 'Male',
    patientPhone: '+91 98990 12845',
    type: 'center_visit',
    slotDate: '2026-10-22',
    timeSlot: '09:00 AM - 09:30 AM',
    packageOrTestNames: ['Advanced Heart Health & Atherosclerosis Panel'],
    sampleType: 'Serum SST',
    status: 'confirmed',
    paymentStatus: 'pay_on_collection',
    totalFee: 2199,
    specialInstructions: 'Priority queue token requested by doctor.'
  }
];

// --- DOCTOR REFERRALS ---
export const INITIAL_DOCTOR_REFERRALS: import('../types/laboratory').LabDoctorReferral[] = [
  {
    id: 'ref-doc-501',
    referralCode: 'DRPRIYA-CARD-2026',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialty: 'Cardiology',
    hospitalOrClinic: 'Apollo Heart & Vascular Institute',
    doctorPhone: '+91 98112 34567',
    patientName: 'Arjun Sharma',
    patientPhone: '+91 98765 43210',
    referredTests: ['Renal Function (KFT)', 'Serum Electrolytes (STAT)'],
    date: '2026-10-21',
    commissionEarned: 250,
    rewardPoints: 250,
    status: 'Results Verified',
    clinicalNotes: 'Sudden onset palpitations, fatigue. Hyperkalemia suspected. Fast turnaround appreciated.',
    paymentSettled: true
  },
  {
    id: 'ref-doc-502',
    referralCode: 'DRSIDDIQUI-MED-2026',
    doctorId: 'doc-5',
    doctorName: 'Dr. Ayesha Siddiqui',
    doctorSpecialty: 'Internal Medicine',
    hospitalOrClinic: 'Prancura Multispecialty Clinic',
    doctorPhone: '+91 98221 44556',
    patientName: 'Pooja Sharma',
    patientPhone: '+91 98111 22334',
    referredTests: ['Complete Blood Count (CBC)', 'Glycemic / Metabolic Panel'],
    date: '2026-10-21',
    commissionEarned: 180,
    rewardPoints: 180,
    status: 'Sample Collected',
    clinicalNotes: 'Marked lethargy. Check for acute blood loss or microcytic anemia.',
    paymentSettled: false
  },
  {
    id: 'ref-doc-503',
    referralCode: 'DRMEHTA-DERM-2026',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Mehta',
    doctorSpecialty: 'Dermatology & Allergy',
    hospitalOrClinic: 'Apex Skin & Laser Center',
    doctorPhone: '+91 99100 88219',
    patientName: 'Vikramaditya Verma',
    patientPhone: '+91 99200 48123',
    referredTests: ['Comprehensive Lipid Profile', 'Liver Function Tests (LFT)'],
    date: '2026-10-20',
    commissionEarned: 220,
    rewardPoints: 220,
    status: 'Report Dispatched',
    clinicalNotes: 'Pre-treatment safety screen prior to systemic oral antifungal initiation.',
    paymentSettled: true
  }
];

// --- BILLING & INVOICES ---
export const INITIAL_LAB_INVOICES: import('../types/laboratory').LabInvoice[] = [
  {
    id: 'inv-lab-901',
    invoiceNo: 'INV-LAB-2026-0814',
    orderId: 'ORD-2026-8804',
    patientName: 'Arjun Sharma',
    patientPhone: '+91 98765 43210',
    patientAbhaId: '91-4412-8921',
    date: '2026-10-20',
    time: '08:45 AM',
    items: [
      { id: 'it-1', description: 'Comprehensive Lipid Profile (9 Parameters)', category: 'Diagnostic Test', price: 550, quantity: 1 },
      { id: 'it-2', description: 'Glycated Hemoglobin (HbA1c & Fasting Glucose)', category: 'Diagnostic Test', price: 450, quantity: 1 },
      { id: 'it-3', description: 'Sterile Vacuum Blood Tube & Phlebotomy Kit', category: 'Special Container', price: 50, quantity: 1 }
    ],
    subtotal: 1050,
    discount: 100,
    taxes: 47.5,
    netAmount: 997.5,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    transactionRef: 'UPI-PRAN-889128014',
    billedBy: 'Sunita Sharma (Billing Cashier)'
  },
  {
    id: 'inv-lab-902',
    invoiceNo: 'INV-LAB-2026-0815',
    orderId: 'ORD-2026-8801',
    patientName: 'Arjun Sharma',
    patientPhone: '+91 98765 43210',
    patientAbhaId: '91-4412-8921',
    date: '2026-10-21',
    time: '09:40 AM',
    items: [
      { id: 'it-4', description: 'Renal Function Panel (KFT + Electrolytes STAT)', category: 'Diagnostic Test', price: 610, quantity: 1 },
      { id: 'it-5', description: 'STAT Emergency Processing Surcharge', category: 'Diagnostic Test', price: 150, quantity: 1 }
    ],
    subtotal: 760,
    discount: 0,
    taxes: 38.0,
    netAmount: 798.0,
    paymentMethod: 'Credit / Debit Card',
    paymentStatus: 'Paid',
    transactionRef: 'CC-HDFC-991204',
    billedBy: 'Sunita Sharma (Billing Cashier)'
  },
  {
    id: 'inv-lab-903',
    invoiceNo: 'INV-LAB-2026-0816',
    appointmentId: 'apt-lab-301',
    patientName: 'Arjun Sharma',
    patientPhone: '+91 98765 43210',
    date: '2026-10-21',
    time: '04:15 PM',
    items: [
      { id: 'it-6', description: 'Comprehensive Executive Full Body Health Check (78 Params)', category: 'Health Package', price: 1499, quantity: 1 },
      { id: 'it-7', description: 'Home Sample Collection & Phlebotomist Safe Travel Kit', category: 'Home Phlebotomy Fee', price: 0, quantity: 1 }
    ],
    subtotal: 1499,
    discount: 0,
    taxes: 74.95,
    netAmount: 1573.95,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    transactionRef: 'UPI-ICICI-4819022',
    billedBy: 'Online Booking Gateway'
  },
  {
    id: 'inv-lab-904',
    invoiceNo: 'INV-LAB-2026-0817',
    appointmentId: 'apt-lab-304',
    patientName: 'Sanjay Aggarwal',
    patientPhone: '+91 98990 12845',
    date: '2026-10-21',
    time: '05:30 PM',
    items: [
      { id: 'it-8', description: 'Advanced Heart Health & Atherosclerosis Panel', category: 'Health Package', price: 2199, quantity: 1 }
    ],
    subtotal: 2199,
    discount: 199,
    taxes: 100.0,
    netAmount: 2100.0,
    paymentMethod: 'Cash',
    paymentStatus: 'Pending',
    billedBy: 'Main Lab Reception Desk'
  }
];

