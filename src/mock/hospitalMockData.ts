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

// ==========================================
// HOSPITAL REVENUE, INVOICING & BILLING TYPES
// ==========================================

export interface HospitalInvoiceItem {
  id: string;
  category: 'Bed & Room Charges' | 'Surgical & Procedure Fee' | 'Doctor Rounds & Consultations' | 'Diagnostic & Imaging' | 'Pharmacy & Consumables' | 'Nursing & ICU Care';
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface HospitalInvoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientAbhaId?: string;
  patientGender?: 'Male' | 'Female' | 'Other';
  patientAge?: number;
  encounterType: 'Inpatient (IPD) Admission' | 'Emergency & Trauma' | 'Outpatient (OPD)' | 'Day Surgery / Cath Lab' | 'ICU Critical Care';
  department: 'Cardiology' | 'Neurology' | 'Orthopedics' | 'General Surgery' | 'Critical Care' | 'Emergency & Trauma' | 'Oncology' | 'Pediatrics';
  doctorName: string;
  admissionDate: string;
  dischargeDate: string;
  wardBed: string;
  items: HospitalInvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  paymentStatus: 'Paid' | 'Partially Paid' | 'Pending Insurance Claim' | 'Overdue';
  paymentMethod: 'TPA / Cashless Health Insurance' | 'UPI' | 'Credit/Debit Card' | 'Ayushman Bharat (PM-JAY)' | 'Cash' | 'Corporate Cashless';
  insuranceDetails?: {
    provider: string;
    policyNumber: string;
    claimId: string;
    claimStatus: 'Approved & Settled' | 'Pre-Auth Approved' | 'Under Review' | 'Disbursed';
    approvedAmount: number;
    coPayAmount: number;
  };
  billingDate: string;
  notes?: string;
}

export const HOSPITAL_DEMO_INVOICES: HospitalInvoice[] = [
  {
    id: 'hosp-inv-8901',
    invoiceNumber: 'APL-2026-8901',
    patientId: 'pat-101',
    patientName: 'Arjun Sharma',
    patientPhone: '+91 98765 43210',
    patientAbhaId: '91-8849-2011-4029',
    patientGender: 'Male',
    patientAge: 44,
    encounterType: 'Inpatient (IPD) Admission',
    department: 'Cardiology',
    doctorName: 'Dr. Priya Sharma',
    admissionDate: '12 Sep 2026',
    dischargeDate: '15 Sep 2026',
    wardBed: 'Deluxe Cardiac Ward 304',
    items: [
      { id: 'it-1', category: 'Bed & Room Charges', description: 'Deluxe Single Ward Bed (3 days @ ₹8,500)', quantity: 3, unitPrice: 8500, totalPrice: 25500 },
      { id: 'it-2', category: 'Surgical & Procedure Fee', description: 'Coronary Angiography & Cath Lab Procedure', quantity: 1, unitPrice: 45000, totalPrice: 45000 },
      { id: 'it-3', category: 'Pharmacy & Consumables', description: 'Drug Eluting Stent (DES) & Balloon Catheter Consumables', quantity: 1, unitPrice: 120000, totalPrice: 120000 },
      { id: 'it-4', category: 'Doctor Rounds & Consultations', description: 'Sr. Interventional Cardiologist Rounds (3 days)', quantity: 3, unitPrice: 4000, totalPrice: 12000 },
      { id: 'it-5', category: 'Diagnostic & Imaging', description: '12-Lead ECG, Cardiac Enzymes & Stress Echo', quantity: 1, unitPrice: 13500, totalPrice: 13500 },
      { id: 'it-6', category: 'Pharmacy & Consumables', description: 'Inpatient Heparin & Cardiovascular Infusions', quantity: 1, unitPrice: 14000, totalPrice: 14000 }
    ],
    subtotal: 230000,
    tax: 0,
    discount: 0,
    totalAmount: 230000,
    amountPaid: 230000,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'TPA / Cashless Health Insurance',
    insuranceDetails: {
      provider: 'Star Health Allied Insurance',
      policyNumber: 'SH-POL-2024-99120',
      claimId: 'SH-CLM-98214',
      claimStatus: 'Approved & Settled',
      approvedAmount: 210000,
      coPayAmount: 20000
    },
    billingDate: '15 Sep 2026',
    notes: 'Cashless pre-auth processed via MediBuddy TPA Desk. Co-pay of ₹20,000 settled via UPI.'
  },
  {
    id: 'hosp-inv-8902',
    invoiceNumber: 'APL-2026-8902',
    patientId: 'pat-102',
    patientName: 'Rajesh Singhal',
    patientPhone: '+91 98112 33445',
    patientAbhaId: '91-4412-8901-2231',
    patientGender: 'Male',
    patientAge: 58,
    encounterType: 'ICU Critical Care',
    department: 'Critical Care',
    doctorName: 'Dr. Raman Singhania',
    admissionDate: '18 Oct 2026',
    dischargeDate: '24 Oct 2026',
    wardBed: 'Medical ICU Bed 06',
    items: [
      { id: 'it-1', category: 'Nursing & ICU Care', description: 'Intensive Care Unit (ICU) Level 3 Stay with Ventilator Support', quantity: 6, unitPrice: 32000, totalPrice: 192000 },
      { id: 'it-2', category: 'Doctor Rounds & Consultations', description: 'Critical Care Intensivist & Pulmonologist Multi-Disciplinary Rounds', quantity: 6, unitPrice: 7000, totalPrice: 42000 },
      { id: 'it-3', category: 'Pharmacy & Consumables', description: 'Broad-Spectrum IV Antibiotics & Inotropic Supports', quantity: 1, unitPrice: 118000, totalPrice: 118000 },
      { id: 'it-4', category: 'Diagnostic & Imaging', description: 'Serial Arterial Blood Gas (ABG), Bedside Ultrasound & High-Resolution CT Chest', quantity: 1, unitPrice: 88000, totalPrice: 88000 }
    ],
    subtotal: 440000,
    tax: 0,
    discount: 0,
    totalAmount: 440000,
    amountPaid: 350000,
    balanceDue: 90000,
    paymentStatus: 'Pending Insurance Claim',
    paymentMethod: 'TPA / Cashless Health Insurance',
    insuranceDetails: {
      provider: 'HDFC ERGO General Insurance',
      policyNumber: 'HE-HEALTH-88291',
      claimId: 'HE-90412',
      claimStatus: 'Pre-Auth Approved',
      approvedAmount: 350000,
      coPayAmount: 90000
    },
    billingDate: '24 Oct 2026',
    notes: 'Initial pre-auth approved for ₹3,50,000. Enhancement request for remaining ₹90,000 under final query review with TPA desk.'
  },
  {
    id: 'hosp-inv-8903',
    invoiceNumber: 'APL-2026-8903',
    patientId: 'pat-103',
    patientName: 'Sunita Mehra',
    patientPhone: '+91 98205 11982',
    patientAbhaId: '91-3301-7782-9901',
    patientGender: 'Female',
    patientAge: 62,
    encounterType: 'Inpatient (IPD) Admission',
    department: 'Orthopedics',
    doctorName: 'Dr. Vikramaditya Joshi',
    admissionDate: '08 Oct 2026',
    dischargeDate: '12 Oct 2026',
    wardBed: 'Orthopedic Special Ward 208',
    items: [
      { id: 'it-1', category: 'Surgical & Procedure Fee', description: 'Unilateral Total Knee Replacement (TKR) OT Package', quantity: 1, unitPrice: 140000, totalPrice: 140000 },
      { id: 'it-2', category: 'Pharmacy & Consumables', description: 'High-Flexion Cobalt-Chromium Knee Implant (FDA Approved)', quantity: 1, unitPrice: 65000, totalPrice: 65000 },
      { id: 'it-3', category: 'Bed & Room Charges', description: 'Twin Sharing Post-Operative Ward (4 days @ ₹4,500)', quantity: 4, unitPrice: 4500, totalPrice: 18000 },
      { id: 'it-4', category: 'Doctor Rounds & Consultations', description: 'Orthopedic Surgeon Rounds & Inpatient Physiotherapy (4 days)', quantity: 4, unitPrice: 3000, totalPrice: 12000 }
    ],
    subtotal: 235000,
    tax: 0,
    discount: 0,
    totalAmount: 235000,
    amountPaid: 235000,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'Ayushman Bharat (PM-JAY)',
    insuranceDetails: {
      provider: 'National Health Authority (AB-PMJAY)',
      policyNumber: 'AB-DEL-99201-PMJAY',
      claimId: 'PMJAY-DL-8812',
      claimStatus: 'Approved & Settled',
      approvedAmount: 235000,
      coPayAmount: 0
    },
    billingDate: '12 Oct 2026',
    notes: 'Government scheme cashless bundle settlement disburse code verified by TMS portal.'
  },
  {
    id: 'hosp-inv-8904',
    invoiceNumber: 'APL-2026-8904',
    patientId: 'pat-104',
    patientName: 'Amitav Roy',
    patientPhone: '+91 98450 77112',
    patientAbhaId: '91-1192-3349-0129',
    patientGender: 'Male',
    patientAge: 39,
    encounterType: 'Day Surgery / Cath Lab',
    department: 'General Surgery',
    doctorName: 'Dr. Ayesha Siddiqui',
    admissionDate: '19 Oct 2026',
    dischargeDate: '19 Oct 2026',
    wardBed: 'Day Surgery Recovery Bay 04',
    items: [
      { id: 'it-1', category: 'Surgical & Procedure Fee', description: 'Laparoscopic Cholecystectomy (Minimally Invasive Gallbladder Resection)', quantity: 1, unitPrice: 75000, totalPrice: 75000 },
      { id: 'it-2', category: 'Nursing & ICU Care', description: 'Modular OT Gas & Anesthesia Monitoring Charges', quantity: 1, unitPrice: 18000, totalPrice: 18000 },
      { id: 'it-3', category: 'Bed & Room Charges', description: 'Day Care Observation Bed (8 hours)', quantity: 1, unitPrice: 6000, totalPrice: 6000 },
      { id: 'it-4', category: 'Pharmacy & Consumables', description: 'Post-Operative Analgesics, Antibiotics & Trocar Dressing Kit', quantity: 1, unitPrice: 13000, totalPrice: 13000 }
    ],
    subtotal: 112000,
    tax: 0,
    discount: 0,
    totalAmount: 112000,
    amountPaid: 112000,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'Credit/Debit Card',
    billingDate: '19 Oct 2026',
    notes: 'Full payment cleared via HDFC Visa Corporate Platinum Card at Discharge Billing Desk.'
  },
  {
    id: 'hosp-inv-8905',
    invoiceNumber: 'APL-2026-8905',
    patientId: 'pat-105',
    patientName: 'Meenakshi Iyer',
    patientPhone: '+91 98920 66554',
    patientAbhaId: '91-7721-8890-4411',
    patientGender: 'Female',
    patientAge: 51,
    encounterType: 'Inpatient (IPD) Admission',
    department: 'Neurology',
    doctorName: 'Dr. Meenakshi Sundaram',
    admissionDate: '20 Oct 2026',
    dischargeDate: '22 Oct 2026',
    wardBed: 'Neuro Stroke Care Suite 12',
    items: [
      { id: 'it-1', category: 'Bed & Room Charges', description: 'Stroke Stepdown Monitored Bed (2 days @ ₹9,000)', quantity: 2, unitPrice: 9000, totalPrice: 18000 },
      { id: 'it-2', category: 'Diagnostic & Imaging', description: 'Brain MRI (3 Tesla) with MR Angiography & Carotid Doppler', quantity: 1, unitPrice: 24500, totalPrice: 24500 },
      { id: 'it-3', category: 'Doctor Rounds & Consultations', description: 'Consultant Neurologist Twice-Daily Rounds', quantity: 2, unitPrice: 5000, totalPrice: 10000 },
      { id: 'it-4', category: 'Pharmacy & Consumables', description: 'Antiplatelet, Statin & Neuro-protective IV Infusions', quantity: 1, unitPrice: 16000, totalPrice: 16000 }
    ],
    subtotal: 68500,
    tax: 0,
    discount: 0,
    totalAmount: 68500,
    amountPaid: 68500,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'UPI',
    billingDate: '22 Oct 2026',
    notes: 'Paid via instant UPI QR code scan at central reception counter.'
  },
  {
    id: 'hosp-inv-8906',
    invoiceNumber: 'APL-2026-8906',
    patientId: 'pat-106',
    patientName: 'Harish Chawla',
    patientPhone: '+91 98221 44556',
    patientAbhaId: '91-6602-1188-3344',
    patientGender: 'Male',
    patientAge: 35,
    encounterType: 'Emergency & Trauma',
    department: 'Emergency & Trauma',
    doctorName: 'Dr. Raman Singhania',
    admissionDate: '25 Oct 2026',
    dischargeDate: '25 Oct 2026',
    wardBed: 'Emergency Triage Bay 02',
    items: [
      { id: 'it-1', category: 'Doctor Rounds & Consultations', description: 'Emergency Physician Acute Trauma Triage & Resuscitation', quantity: 1, unitPrice: 3500, totalPrice: 3500 },
      { id: 'it-2', category: 'Diagnostic & Imaging', description: 'Polytrauma Digital X-Rays (Chest & Pelvis) & Bedside FAST Ultrasound', quantity: 1, unitPrice: 6500, totalPrice: 6500 },
      { id: 'it-3', category: 'Surgical & Procedure Fee', description: 'Minor OT Wound Debridement & Layered Suturing', quantity: 1, unitPrice: 5500, totalPrice: 5500 },
      { id: 'it-4', category: 'Pharmacy & Consumables', description: 'Tetanus Toxoid, IV Fluids, Antibiotics & Dressing Consumables', quantity: 1, unitPrice: 3000, totalPrice: 3000 }
    ],
    subtotal: 18500,
    tax: 0,
    discount: 0,
    totalAmount: 18500,
    amountPaid: 10000,
    balanceDue: 8500,
    paymentStatus: 'Partially Paid',
    paymentMethod: 'UPI',
    billingDate: '25 Oct 2026',
    notes: 'Initial emergency deposit of ₹10,000 collected. Patient requested 48-hour deferral for residual ₹8,500 due on follow-up visit.'
  },
  {
    id: 'hosp-inv-8907',
    invoiceNumber: 'APL-2026-8907',
    patientId: 'pat-107',
    patientName: 'Dr. Anjali Deshpande',
    patientPhone: '+91 98192 88771',
    patientAbhaId: '91-8822-4411-9900',
    patientGender: 'Female',
    patientAge: 48,
    encounterType: 'Outpatient (OPD)',
    department: 'Cardiology',
    doctorName: 'Dr. Priya Sharma',
    admissionDate: '26 Oct 2026',
    dischargeDate: '26 Oct 2026',
    wardBed: 'OPD Consultation Suite 104',
    items: [
      { id: 'it-1', category: 'Doctor Rounds & Consultations', description: 'Sr. Consultant Cardiology Comprehensive OPD Consultation', quantity: 1, unitPrice: 2000, totalPrice: 2000 },
      { id: 'it-2', category: 'Diagnostic & Imaging', description: '2D Speckle Tracking Echocardiography & Treadmill Stress Test (TMT)', quantity: 1, unitPrice: 8500, totalPrice: 8500 },
      { id: 'it-3', category: 'Diagnostic & Imaging', description: 'High-Sensitivity Troponin-I & NT-proBNP Serum Panel', quantity: 1, unitPrice: 2000, totalPrice: 2000 }
    ],
    subtotal: 12500,
    tax: 0,
    discount: 0,
    totalAmount: 12500,
    amountPaid: 12500,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'UPI',
    billingDate: '26 Oct 2026',
    notes: 'Paid in full via GPay at Cardiology outpatient registration desk.'
  },
  {
    id: 'hosp-inv-8908',
    invoiceNumber: 'APL-2026-8908',
    patientId: 'pat-108',
    patientName: 'Vikram Merchant',
    patientPhone: '+91 98331 22991',
    patientAbhaId: '91-2299-8811-0022',
    patientGender: 'Male',
    patientAge: 56,
    encounterType: 'Inpatient (IPD) Admission',
    department: 'Oncology',
    doctorName: 'Dr. Raman Singhania',
    admissionDate: '24 Oct 2026',
    dischargeDate: '25 Oct 2026',
    wardBed: 'Day Oncology Lounge Suite 03',
    items: [
      { id: 'it-1', category: 'Bed & Room Charges', description: 'Chemotherapy Day Care Infusion Lounge (1 Day)', quantity: 1, unitPrice: 5000, totalPrice: 5000 },
      { id: 'it-2', category: 'Pharmacy & Consumables', description: 'Targeted Monoclonal Antibody Infusion & Antiemetic Regimen', quantity: 1, unitPrice: 38000, totalPrice: 38000 },
      { id: 'it-3', category: 'Diagnostic & Imaging', description: 'Serial CBC, LFT, KFT & Flow Cytometry Monitoring', quantity: 1, unitPrice: 7000, totalPrice: 7000 },
      { id: 'it-4', category: 'Doctor Rounds & Consultations', description: 'Medical Oncologist Protocol Review & Administration Oversight', quantity: 1, unitPrice: 4000, totalPrice: 4000 }
    ],
    subtotal: 54000,
    tax: 0,
    discount: 0,
    totalAmount: 54000,
    amountPaid: 54000,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'Corporate Cashless',
    insuranceDetails: {
      provider: 'Tata Consultancy Services (TCS) Healthcare Network',
      policyNumber: 'CORP-TCS-EMP-7712',
      claimId: 'CORP-TCS-9021',
      claimStatus: 'Approved & Settled',
      approvedAmount: 54000,
      coPayAmount: 0
    },
    billingDate: '25 Oct 2026',
    notes: 'Direct corporate settlement authorization approved by Tata Memorial Network liaison.'
  },
  {
    id: 'hosp-inv-8909',
    invoiceNumber: 'APL-2026-8909',
    patientId: 'pat-109',
    patientName: 'Kabir Sharma',
    patientPhone: '+91 98201 55667',
    patientAbhaId: '91-5501-3322-8811',
    patientGender: 'Male',
    patientAge: 6,
    encounterType: 'Inpatient (IPD) Admission',
    department: 'Pediatrics',
    doctorName: 'Dr. Ananya Sen',
    admissionDate: '21 Oct 2026',
    dischargeDate: '23 Oct 2026',
    wardBed: 'Pediatric Care Room 101',
    items: [
      { id: 'it-1', category: 'Bed & Room Charges', description: 'Pediatric Deluxe Room with Mother Stay (2 days @ ₹6,000)', quantity: 2, unitPrice: 6000, totalPrice: 12000 },
      { id: 'it-2', category: 'Doctor Rounds & Consultations', description: 'Pediatrician Consultations & Nebulization Protocol Supervision', quantity: 2, unitPrice: 3500, totalPrice: 7000 },
      { id: 'it-3', category: 'Pharmacy & Consumables', description: 'IV Antibiotics, Pediatric Bronchodilators & Infusion Sets', quantity: 1, unitPrice: 11000, totalPrice: 11000 },
      { id: 'it-4', category: 'Diagnostic & Imaging', description: 'Pediatric Digital Chest X-Ray & Blood Culture Series', quantity: 1, unitPrice: 8000, totalPrice: 8000 }
    ],
    subtotal: 38000,
    tax: 0,
    discount: 0,
    totalAmount: 38000,
    amountPaid: 38000,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'Credit/Debit Card',
    billingDate: '23 Oct 2026',
    notes: 'Settled via ICICI Coral Credit Card at Pediatric wing cashier.'
  },
  {
    id: 'hosp-inv-8910',
    invoiceNumber: 'APL-2026-8910',
    patientId: 'pat-110',
    patientName: 'Pooja Venkatesh',
    patientPhone: '+91 98192 77889',
    patientAbhaId: '91-9988-1122-3344',
    patientGender: 'Female',
    patientAge: 29,
    encounterType: 'Emergency & Trauma',
    department: 'Emergency & Trauma',
    doctorName: 'Dr. Raman Singhania',
    admissionDate: '26 Oct 2026',
    dischargeDate: '26 Oct 2026',
    wardBed: 'Emergency Minor OT Bay 01',
    items: [
      { id: 'it-1', category: 'Doctor Rounds & Consultations', description: 'Emergency Physician Consultation & Assessment', quantity: 1, unitPrice: 2200, totalPrice: 2200 },
      { id: 'it-2', category: 'Surgical & Procedure Fee', description: 'Foreign Body Extraction & Topical Skin Suture Closure', quantity: 1, unitPrice: 6000, totalPrice: 6000 },
      { id: 'it-3', category: 'Pharmacy & Consumables', description: 'Tetanus Immunization, Local Anesthetic & Sterile Dressing Pack', quantity: 1, unitPrice: 2500, totalPrice: 2500 },
      { id: 'it-4', category: 'Diagnostic & Imaging', description: 'Digital Soft Tissue X-Ray Forearm', quantity: 1, unitPrice: 3500, totalPrice: 3500 }
    ],
    subtotal: 14200,
    tax: 0,
    discount: 0,
    totalAmount: 14200,
    amountPaid: 14200,
    balanceDue: 0,
    paymentStatus: 'Paid',
    paymentMethod: 'Cash',
    billingDate: '26 Oct 2026',
    notes: 'Paid in cash at Emergency billing counter. Cash receipt #RCP-DEL-401 issued.'
  }
];
