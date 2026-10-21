export interface LabParameter {
  name: string;
  value: string;
  unit: string;
  range: string;
  status: 'normal' | 'high' | 'low';
}

export interface HospitalLabReport {
  id: string;
  title: string;
  category: 'Hematology' | 'Metabolic & Glycemic' | 'Hepatic (LFT)' | 'Renal (KFT)' | 'Cardiovascular' | 'Endocrine' | 'Clinical Pathology';
  facility: string;
  date: string;
  verifiedBy: string;
  parameters: LabParameter[];
  impression: string;
  pdfFilename: string;
  isAbnormal: boolean;
}

export interface HospitalPrescription {
  id: string;
  doctorName: string;
  specialty: string;
  hospital: string;
  date: string;
  diagnosis: string;
  status: 'Active' | 'Completed' | 'Discontinued';
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    route: string;
    duration: string;
    instructions: string;
  }[];
  advice: string;
}

export interface HospitalMedicalRecord {
  id: string;
  type: 'Inpatient Admission' | 'OPD Consultation' | 'Emergency Encounter' | 'Surgery / Procedure';
  hospitalName: string;
  doctorName: string;
  specialty: string;
  date: string;
  diagnosis: string;
  icdCode: string;
  summary: string;
  treatmentGiven: string;
  dischargeAdvice: string;
}

export interface HospitalImagingDocument {
  id: string;
  title: string;
  modality: 'MRI' | 'X-Ray' | 'ECG' | 'Ultrasound' | 'CT Scan' | 'Discharge Summary';
  facility: string;
  date: string;
  radiologist: string;
  findings: string;
  impression: string;
  pdfFilename: string;
}

export interface HospitalTimelineItem {
  id: string;
  date: string;
  type: 'Consultation' | 'Laboratory' | 'Prescription' | 'Diagnosis' | 'Admission' | 'Imaging';
  title: string;
  facility: string;
  provider: string;
  summary: string;
  badgeColor: string;
}

export interface HospitalAuditLog {
  id: string;
  timestamp: string;
  staffName: string;
  staffId: string;
  hospital: string;
  action: 'OTP Requested' | 'OTP Verified' | 'Record Accessed' | 'Lab Report Downloaded' | 'Prescription Added' | 'Clinical Note Recorded' | 'Session Terminated';
  patientId: string;
  patientName: string;
  purpose: string;
  ipAddress: string;
}

export interface HospitalProfile {
  hospitalId: string;
  name: string;
  regNumber: string;
  address: string;
  staffName: string;
  staffId: string;
  roleTitle: string;
  department: string;
  contactEmail: string;
  phone: string;
  nabhAccredited: boolean;
}

export const DEFAULT_HOSPITAL_PROFILE: HospitalProfile = {
  hospitalId: 'HOSP-DEL-101',
  name: 'Apollo Multispecialty Hospital, New Delhi',
  regNumber: 'NABH-DL-2022-0994',
  address: 'Mathura Road, Sarita Vihar, New Delhi - 110076',
  staffName: 'Dr. Raman Singhania',
  staffId: 'DOC-RAMAN-402',
  roleTitle: 'Chief Medical Officer & Superintendent (MD, Internal Medicine)',
  department: 'Emergency & Acute Clinical Care',
  contactEmail: 'raman.singhania@apollohospitals.demo',
  phone: '+91 11 2692 5858',
  nabhAccredited: true
};

export const HOSPITAL_DEMO_LAB_REPORTS: HospitalLabReport[] = [
  {
    id: 'lab-rep-1',
    title: 'Complete Blood Count (CBC) with Differential & ESR',
    category: 'Hematology',
    facility: 'Apollo Central Pathology & Diagnostics',
    date: '14 Oct 2026',
    verifiedBy: 'Dr. Suresh Varma, MD (Pathology)',
    pdfFilename: 'CBC_Report_ArjunSharma_Oct2026.pdf',
    impression: 'Normal erythropoiesis and thrombopoiesis. Mild reactive absolute eosinophilia noted.',
    isAbnormal: false,
    parameters: [
      { name: 'Hemoglobin (Hb)', value: '14.8', unit: 'g/dL', range: '13.5 - 17.5', status: 'normal' },
      { name: 'Total Leukocyte Count (WBC)', value: '7,400', unit: '/cu.mm', range: '4,000 - 11,000', status: 'normal' },
      { name: 'Platelet Count', value: '260,000', unit: '/cu.mm', range: '150,000 - 450,000', status: 'normal' },
      { name: 'Packed Cell Volume (PCV)', value: '44.2', unit: '%', range: '40.0 - 50.0', status: 'normal' },
      { name: 'Neutrophils', value: '62', unit: '%', range: '40 - 70', status: 'normal' },
      { name: 'Lymphocytes', value: '29', unit: '%', range: '20 - 40', status: 'normal' },
      { name: 'Eosinophils', value: '6.5', unit: '%', range: '1 - 6', status: 'high' },
      { name: 'Erythrocyte Sedimentation Rate (ESR)', value: '11', unit: 'mm/1st hr', range: '0 - 15', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-2',
    title: 'Comprehensive Lipid Profile & Cardiovascular Risk Panel',
    category: 'Cardiovascular',
    facility: 'Apollo Heart Institute Bio-Chemistry Lab',
    date: '15 Sep 2026',
    verifiedBy: 'Dr. K. L. Narayanan, MD (Biochemistry)',
    pdfFilename: 'Lipid_Profile_ArjunSharma_Sep2026.pdf',
    impression: 'Borderline elevated serum total cholesterol and LDL. Triglycerides within normal limits. Statin therapy recommended.',
    isAbnormal: true,
    parameters: [
      { name: 'Total Cholesterol', value: '218', unit: 'mg/dL', range: '< 200 (Desirable)', status: 'high' },
      { name: 'Triglycerides', value: '142', unit: 'mg/dL', range: '< 150 (Normal)', status: 'normal' },
      { name: 'HDL Cholesterol (Good)', value: '46', unit: 'mg/dL', range: '> 40 (Optimal)', status: 'normal' },
      { name: 'LDL Cholesterol (Calculated)', value: '144', unit: 'mg/dL', range: '< 100 (Optimal)', status: 'high' },
      { name: 'VLDL Cholesterol', value: '28.4', unit: 'mg/dL', range: '5.0 - 30.0', status: 'normal' },
      { name: 'Total Cholesterol / HDL Ratio', value: '4.7', unit: 'ratio', range: '< 4.5', status: 'high' }
    ]
  },
  {
    id: 'lab-rep-3',
    title: 'Liver Function Tests (LFT) with Enzymes & Proteins',
    category: 'Hepatic (LFT)',
    facility: 'Fortis Clinical Diagnostics Lab',
    date: '10 Aug 2026',
    verifiedBy: 'Dr. Ananya Roy, MD (Biochemistry)',
    pdfFilename: 'LFT_Report_ArjunSharma_Aug2026.pdf',
    impression: 'Normal hepatic parenchyma enzyme activity and bilirubin clearance. No hepatocellular injury.',
    isAbnormal: false,
    parameters: [
      { name: 'Bilirubin Total', value: '0.8', unit: 'mg/dL', range: '0.2 - 1.2', status: 'normal' },
      { name: 'Bilirubin Direct', value: '0.2', unit: 'mg/dL', range: '0.0 - 0.3', status: 'normal' },
      { name: 'SGOT / AST', value: '26', unit: 'U/L', range: '10 - 40', status: 'normal' },
      { name: 'SGPT / ALT', value: '31', unit: 'U/L', range: '10 - 45', status: 'normal' },
      { name: 'Alkaline Phosphatase (ALP)', value: '88', unit: 'U/L', range: '30 - 120', status: 'normal' },
      { name: 'Total Protein', value: '7.4', unit: 'g/dL', range: '6.0 - 8.3', status: 'normal' },
      { name: 'Serum Albumin', value: '4.5', unit: 'g/dL', range: '3.5 - 5.0', status: 'normal' },
      { name: 'A/G Ratio', value: '1.55', unit: 'ratio', range: '1.2 - 2.0', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-4',
    title: 'Kidney Function Tests (KFT) & Serum Electrolytes',
    category: 'Renal (KFT)',
    facility: 'Apollo Central Pathology & Diagnostics',
    date: '15 Sep 2026',
    verifiedBy: 'Dr. Suresh Varma, MD (Pathology)',
    pdfFilename: 'KFT_Electrolytes_ArjunSharma_Sep2026.pdf',
    impression: 'Optimal renal clearance with normal glomerular filtration rate. Electrolytes balanced.',
    isAbnormal: false,
    parameters: [
      { name: 'Blood Urea Nitrogen (BUN)', value: '14.2', unit: 'mg/dL', range: '7.0 - 20.0', status: 'normal' },
      { name: 'Serum Creatinine', value: '0.9', unit: 'mg/dL', range: '0.7 - 1.3', status: 'normal' },
      { name: 'eGFR (CKD-EPI)', value: '102', unit: 'mL/min/1.73m²', range: '> 90', status: 'normal' },
      { name: 'Serum Uric Acid', value: '5.4', unit: 'mg/dL', range: '3.5 - 7.2', status: 'normal' },
      { name: 'Serum Sodium (Na+)', value: '140', unit: 'mEq/L', range: '135 - 145', status: 'normal' },
      { name: 'Serum Potassium (K+)', value: '4.2', unit: 'mEq/L', range: '3.5 - 5.1', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-5',
    title: 'Glycemic Control & Glycated Hemoglobin (HbA1c)',
    category: 'Metabolic & Glycemic',
    facility: 'Max Lab Services Saket',
    date: '15 Sep 2026',
    verifiedBy: 'Dr. Manisha Sen, MD',
    pdfFilename: 'HbA1c_FastingSugar_ArjunSharma.pdf',
    impression: 'Glycated hemoglobin within normal non-diabetic range. Fasting glucose optimal.',
    isAbnormal: false,
    parameters: [
      { name: 'Fasting Blood Glucose', value: '92', unit: 'mg/dL', range: '70 - 99', status: 'normal' },
      { name: 'Post-Prandial Glucose (PP)', value: '124', unit: 'mg/dL', range: '< 140', status: 'normal' },
      { name: 'HbA1c (Glycated Hb)', value: '5.4', unit: '%', range: '< 5.7 (Normal)', status: 'normal' },
      { name: 'Estimated Average Glucose (eAG)', value: '108', unit: 'mg/dL', range: '80 - 120', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-6',
    title: 'Thyroid Stimulating Hormone (TSH) & Free Thyroxine',
    category: 'Endocrine',
    facility: 'Apollo Central Pathology & Diagnostics',
    date: '20 Jun 2026',
    verifiedBy: 'Dr. Suresh Varma, MD (Pathology)',
    pdfFilename: 'TSH_ThyroidPanel_ArjunSharma.pdf',
    impression: 'Euthyroid state. Normal thyroid regulatory axis.',
    isAbnormal: false,
    parameters: [
      { name: 'Ultrasensitive TSH', value: '2.14', unit: 'uIU/mL', range: '0.45 - 4.50', status: 'normal' },
      { name: 'Free T3', value: '3.1', unit: 'pg/mL', range: '2.0 - 4.4', status: 'normal' },
      { name: 'Free T4', value: '1.25', unit: 'ng/dL', range: '0.82 - 1.77', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-7',
    title: 'Complete Urine Routine, Microscopic & Protein Screen',
    category: 'Clinical Pathology',
    facility: 'Apollo Central Pathology & Diagnostics',
    date: '14 Oct 2026',
    verifiedBy: 'Dr. Suresh Varma, MD (Pathology)',
    pdfFilename: 'Urine_Routine_ArjunSharma.pdf',
    impression: 'Clear specimen. Nil proteinuria, glucosuria, or active sediment.',
    isAbnormal: false,
    parameters: [
      { name: 'Specific Gravity', value: '1.018', unit: '-', range: '1.005 - 1.030', status: 'normal' },
      { name: 'Urine pH', value: '6.0', unit: '-', range: '5.0 - 7.5', status: 'normal' },
      { name: 'Protein (Albumin)', value: 'Nil', unit: '-', range: 'Negative / Nil', status: 'normal' },
      { name: 'Glucose', value: 'Nil', unit: '-', range: 'Negative / Nil', status: 'normal' },
      { name: 'Pus Cells (WBC)', value: '1-2', unit: '/HPF', range: '0 - 5', status: 'normal' },
      { name: 'Red Blood Cells (RBC)', value: 'Nil', unit: '/HPF', range: '0 - 2', status: 'normal' }
    ]
  }
];

export const HOSPITAL_DEMO_PRESCRIPTIONS: HospitalPrescription[] = [
  {
    id: 'rx-2026-001',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Senior Consultant Cardiologist',
    hospital: 'Apollo Heart Institute, New Delhi',
    date: '15 Sep 2026',
    diagnosis: 'Mild Essential Hypertension & Cardiovascular Risk Prophylaxis',
    status: 'Active',
    medications: [
      { name: 'Telmisartan 40mg (Telma 40)', dosage: '1 Tab', frequency: 'Once daily (Morning after breakfast)', route: 'Oral', duration: '90 Days', instructions: 'Monitor BP weekly. Target < 130/80 mmHg' },
      { name: 'Atorvastatin 20mg (Atorva 20)', dosage: '1 Tab', frequency: 'Once daily (Night at bedtime)', route: 'Oral', duration: '90 Days', instructions: 'Lipid reduction; avoid grapefruit juice' },
      { name: 'Omega-3 Marine Triglycerides 1000mg', dosage: '1 Softgel', frequency: 'Once daily with meals', route: 'Oral', duration: '60 Days', instructions: 'Cardioprotective dietary supplement' }
    ],
    advice: 'Low sodium diet (< 4g/day). 30 mins brisk walking 5 days a week. Repeat lipid profile after 3 months.'
  },
  {
    id: 'rx-2026-002',
    doctorName: 'Dr. Ayesha Siddiqui',
    specialty: 'Consultant General Physician',
    hospital: 'Fortis Memorial Clinical Center',
    date: '02 Oct 2026',
    diagnosis: 'Acute Viral Upper Respiratory Infection (URI) with Dry Cough',
    status: 'Completed',
    medications: [
      { name: 'Paracetamol 650mg (Dolo 650)', dosage: '1 Tab', frequency: 'Thrice daily (TDS) as needed', route: 'Oral', duration: '5 Days', instructions: 'Take only if temperature > 99.5°F or body aches' },
      { name: 'Montelukast 10mg + Levocetirizine 5mg', dosage: '1 Tab', frequency: 'Once daily at night (HS)', route: 'Oral', duration: '7 Days', instructions: 'Relieves allergic rhinitis and dry nighttime cough' },
      { name: 'Vitamin C + Zinc Chewable 500mg', dosage: '1 Chewable', frequency: 'Once daily after breakfast', route: 'Oral', duration: '15 Days', instructions: 'Immune support' }
    ],
    advice: 'Steam inhalation twice daily. Adequate oral hydration (min 2.5 Liters/day). Review if fever persists beyond 5 days.'
  },
  {
    id: 'rx-2026-003',
    doctorName: 'Dr. Raman Singhania',
    specialty: 'Internal Medicine',
    hospital: 'Apollo Multispecialty Hospital',
    date: '18 Jun 2026',
    diagnosis: 'Mild Peripheral Edema secondary to Calcium Channel Blocker',
    status: 'Discontinued',
    medications: [
      { name: 'Amlodipine 5mg', dosage: '1 Tab', frequency: 'Once daily (Morning)', route: 'Oral', duration: 'Discontinued', instructions: 'Discontinued due to bilateral pedal edema; substituted with ARB.' }
    ],
    advice: 'Discontinue Amlodipine. Elevate feet while sleeping. Switch to Telmisartan.'
  }
];

export const HOSPITAL_DEMO_RECORDS: HospitalMedicalRecord[] = [
  {
    id: 'rec-001',
    type: 'Inpatient Admission',
    hospitalName: 'Apollo Multispecialty Hospital',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Cardiology & Internal Medicine',
    date: '14 Sep 2026 - 15 Sep 2026',
    diagnosis: 'Atypical Precordial Discomfort, Evaluated & Ruled Out Acute Coronary Syndrome',
    icdCode: 'ICD-10: R07.9 (Chest Pain, Unspecified)',
    summary: 'Patient Arjun Sharma presented with transient chest tightness following physical exertion. High-sensitivity Troponin-I negative x 2. Stress ECG and 2D-Echo showed normal ejection fraction (62%). Discharged in stable condition on oral antihypertensives.',
    treatmentGiven: 'Telemetry monitoring, oral Telmisartan 40mg, statin therapy, supportive care.',
    dischargeAdvice: 'Follow up in Cardiology OPD after 4 weeks. Report immediately if chest pain recurs with sweating.'
  },
  {
    id: 'rec-002',
    type: 'OPD Consultation',
    hospitalName: 'Fortis Memorial Clinical Center',
    doctorName: 'Dr. Ayesha Siddiqui',
    specialty: 'General Physician',
    date: '02 Oct 2026',
    diagnosis: 'Acute Viral URI with Tracheitis',
    icdCode: 'ICD-10: J06.9 (Acute Upper Respiratory Infection)',
    summary: 'Complaints of sore throat, low-grade pyrexia, and dry hacking cough. Lungs clear on auscultation. Vitals stable (BP 122/82 mmHg, SpO2 99%). Symptomatic therapy prescribed.',
    treatmentGiven: 'Antipyretics, antihistamine-bronchodilator combination, oral fluids.',
    dischargeAdvice: 'Warm saline gargles, adequate sleep, avoid dust exposure.'
  },
  {
    id: 'rec-003',
    type: 'Surgery / Procedure',
    hospitalName: 'Max Super Speciality Hospital',
    doctorName: 'Dr. K. S. Bhasin, MS, FRCS',
    specialty: 'Minimal Access & General Surgery',
    date: '18 Nov 2021',
    diagnosis: 'Acute Suppurative Appendicitis',
    icdCode: 'ICD-10: K35.8 (Acute Appendicitis)',
    summary: 'Laparoscopic appendectomy performed under general anesthesia. Intra-operative findings: Inflamed retrocecal appendix with no perforation. Smooth postoperative recovery. Stitches removed on Day 7.',
    treatmentGiven: 'Laparoscopic appendectomy, IV Ceftriaxone, analgesics.',
    dischargeAdvice: 'Healed normally without complications. Lifelong surgical clearance.'
  }
];

export const HOSPITAL_DEMO_IMAGING: HospitalImagingDocument[] = [
  {
    id: 'img-001',
    title: 'Magnetic Resonance Imaging (MRI) Brain - 3 Tesla',
    modality: 'MRI',
    facility: 'Apollo Advanced Diagnostic Imaging Center',
    date: '28 Aug 2026',
    radiologist: 'Dr. Meenakshi Sundaram, DMRD, DNB',
    findings: 'Multiplanar T1, T2, FLAIR, and DWI sequences obtained. No focal parenchymal signal abnormality or acute territorial infarct. Ventricular system, basal cisterns, and major flow voids are normal. No mass effect or midline shift.',
    impression: 'Normal Brain MRI scan. No evidence of acute intracranial pathology or microvascular ischemic disease.',
    pdfFilename: 'Brain_MRI_3T_ArjunSharma_Aug2026.pdf'
  },
  {
    id: 'img-002',
    title: 'Digital Chest Radiograph (X-Ray Chest PA View)',
    modality: 'X-Ray',
    facility: 'Apollo Heart Institute Radiology Bay',
    date: '14 Sep 2026',
    radiologist: 'Dr. Rajesh Khurana, MD (Radiology)',
    findings: 'Trachea midline. Cardiac silhouette is within normal limits for size (cardiothoracic ratio < 0.50). Lung fields clear with normal bronchovascular markings. Both costophrenic and cardiophrenic angles are acute.',
    impression: 'Normal chest radiograph. No active pulmonary consolidation, pleural effusion, or pneumothorax.',
    pdfFilename: 'Chest_XRay_PA_ArjunSharma.pdf'
  },
  {
    id: 'img-003',
    title: '12-Lead Diagnostic Electrocardiogram (ECG)',
    modality: 'ECG',
    facility: 'Apollo Heart Institute Emergency OPD',
    date: '14 Sep 2026',
    radiologist: 'Dr. Priya Sharma (Interpreting Cardiologist)',
    findings: 'Normal sinus rhythm at 72 bpm. PR interval 152 ms, QRS duration 86 ms, QTc 418 ms. Normal axis (+55 degrees). No pathological Q waves or acute ST-T elevation / depression.',
    impression: 'Normal 12-lead ECG. No electrocardiographic evidence of acute myocardial ischemia.',
    pdfFilename: '12_Lead_ECG_ArjunSharma.pdf'
  },
  {
    id: 'img-004',
    title: 'Ultrasound Whole Abdomen & Pelvis (USG)',
    modality: 'Ultrasound',
    facility: 'Fortis Memorial Imaging Services',
    date: '12 Feb 2024',
    radiologist: 'Dr. Suniti Rao, MD',
    findings: 'Liver normal size (13.8 cm) with uniform echotexture. Gallbladder, pancreas, spleen, and both kidneys appear normal. Appendix surgically absent. Urinary bladder normal.',
    impression: 'Normal ultrasonogram of the abdomen and pelvis. Post-appendectomy status verified.',
    pdfFilename: 'USG_Abdomen_ArjunSharma.pdf'
  }
];

export const HOSPITAL_DEMO_TIMELINE: HospitalTimelineItem[] = [
  {
    id: 'tl-1',
    date: '14 Oct 2026',
    type: 'Laboratory',
    title: 'Complete Blood Count & Urine Routine',
    facility: 'Apollo Central Pathology',
    provider: 'Dr. Suresh Varma',
    summary: 'Routine health checkup tests. Hemoglobin 14.8 g/dL, Platelets 260k, normal urine microscopy.',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200'
  },
  {
    id: 'tl-2',
    date: '02 Oct 2026',
    type: 'Consultation',
    title: 'Acute Viral URI OPD Consultation',
    facility: 'Fortis Memorial Clinical Center',
    provider: 'Dr. Ayesha Siddiqui',
    summary: 'Treatment for seasonal cough and pharyngitis. Prescribed Dolo 650 and Montelukast-Levocetirizine.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'tl-3',
    date: '15 Sep 2026',
    type: 'Admission',
    title: 'Inpatient Cardiac Observation & Discharge',
    facility: 'Apollo Multispecialty Hospital',
    provider: 'Dr. Priya Sharma',
    summary: 'Short-stay admission to rule out ACS. Stress echo and troponins negative. Initiated Telmisartan 40mg.',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  {
    id: 'tl-4',
    date: '15 Sep 2026',
    type: 'Laboratory',
    title: 'Lipid Profile, KFT & Glycemic Panel',
    facility: 'Apollo Heart Institute Labs',
    provider: 'Dr. K. L. Narayanan',
    summary: 'Total cholesterol 218 mg/dL, LDL 144 mg/dL. HbA1c 5.4% (normal non-diabetic). Serum creatinine 0.9 mg/dL.',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200'
  },
  {
    id: 'tl-5',
    date: '28 Aug 2026',
    type: 'Imaging',
    title: 'Brain MRI (3 Tesla) Investigation',
    facility: 'Apollo Advanced Diagnostic Center',
    provider: 'Dr. Meenakshi Sundaram',
    summary: 'Screening for tension headaches. Completely unremarkable cerebral parenchyma with patent vasculature.',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  {
    id: 'tl-6',
    date: '18 Jun 2026',
    type: 'Prescription',
    title: 'Antihypertensive Regimen Optimization',
    facility: 'Apollo Multispecialty Hospital',
    provider: 'Dr. Raman Singhania',
    summary: 'Discontinued Amlodipine due to pedal edema. Switched to Telmisartan 40mg with resolution of symptoms.',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'tl-7',
    date: '12 Feb 2024',
    type: 'Imaging',
    title: 'Ultrasound Whole Abdomen & Pelvis',
    facility: 'Fortis Memorial Imaging',
    provider: 'Dr. Suniti Rao',
    summary: 'Normal abdominal ultrasound. Verified normal organ architecture and healed surgical bed.',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  {
    id: 'tl-8',
    date: '18 Nov 2021',
    type: 'Diagnosis',
    title: 'Laparoscopic Appendectomy Surgery',
    facility: 'Max Super Speciality Hospital',
    provider: 'Dr. K. S. Bhasin, MS, FRCS',
    summary: 'Emergency laparoscopic resection of acute inflamed appendix. Uncomplicated post-op recovery.',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
  }
];

export const HOSPITAL_DEMO_AUDIT_LOGS: HospitalAuditLog[] = [
  {
    id: 'aud-101',
    timestamp: '16 Oct 2026 14:15:22',
    staffName: 'Dr. Raman Singhania',
    staffId: 'DOC-RAMAN-402',
    hospital: 'Apollo Multispecialty Hospital',
    action: 'OTP Verified',
    patientId: '91-8849-2011-4029',
    patientName: 'Arjun Sharma',
    purpose: 'Emergency & General Clinical Care',
    ipAddress: '10.14.88.21 (Internal Hospital VLAN)'
  },
  {
    id: 'aud-102',
    timestamp: '16 Oct 2026 14:15:02',
    staffName: 'Dr. Raman Singhania',
    staffId: 'DOC-RAMAN-402',
    hospital: 'Apollo Multispecialty Hospital',
    action: 'OTP Requested',
    patientId: '91-8849-2011-4029',
    patientName: 'Arjun Sharma',
    purpose: 'Emergency & General Clinical Care',
    ipAddress: '10.14.88.21 (Internal Hospital VLAN)'
  },
  {
    id: 'aud-103',
    timestamp: '14 Oct 2026 11:20:44',
    staffName: 'Dr. Suresh Varma',
    staffId: 'DOC-PATH-881',
    hospital: 'Apollo Central Pathology',
    action: 'Record Accessed',
    patientId: '91-8849-2011-4029',
    patientName: 'Arjun Sharma',
    purpose: 'Diagnostic Lab Review',
    ipAddress: '10.14.92.10 (Pathology Workstation 3)'
  },
  {
    id: 'aud-104',
    timestamp: '15 Sep 2026 16:45:10',
    staffName: 'Dr. Priya Sharma',
    staffId: 'DOC-CARD-102',
    hospital: 'Apollo Heart Institute',
    action: 'Prescription Added',
    patientId: '91-8849-2011-4029',
    patientName: 'Arjun Sharma',
    purpose: 'Inpatient Discharge Authorization',
    ipAddress: '10.14.88.104 (CCU Station Alpha)'
  },
  {
    id: 'aud-105',
    timestamp: '15 Sep 2026 11:10:05',
    staffName: 'Dr. K. L. Narayanan',
    staffId: 'DOC-BIO-229',
    hospital: 'Apollo Heart Institute Labs',
    action: 'Lab Report Downloaded',
    patientId: '91-8849-2011-4029',
    patientName: 'Arjun Sharma',
    purpose: 'Cardiovascular Evaluation',
    ipAddress: '10.14.92.14 (BioChem Analyzer Bay)'
  }
];
