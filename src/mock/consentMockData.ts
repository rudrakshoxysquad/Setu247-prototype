import { DataCategory, RecipientEntity, PatientConsentGrant } from '../types';

export const PATIENT_DATA_CATEGORIES: DataCategory[] = [
  {
    id: 'basic_info',
    name: 'Basic Demographics & Vitals',
    iconName: 'User',
    description: 'Patient identity, age, gender, blood group, ABHA number and baseline vitals',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'bi-identity',
        title: 'Full Name, Age & Gender',
        subtitle: 'Arjun Sharma • 34 Years • Male',
        summary: 'Primary citizen demographic identification'
      },
      {
        id: 'bi-blood',
        title: 'Blood Group & Rh Factor',
        subtitle: 'O Positive (O+)',
        summary: 'Universal donor red blood cell compatibility'
      },
      {
        id: 'bi-abha',
        title: 'ABHA Health ID & Address',
        subtitle: '91-8849-2011-4029 • arjun.sharma@abdm',
        summary: 'National Digital Health Mission Unique ID'
      },
      {
        id: 'bi-vitals',
        title: 'Baseline Clinical Vitals',
        subtitle: 'BP 120/80 mmHg • Pulse 72 bpm • SpO2 99% • BMI 23.4',
        summary: 'Recorded during latest outpatient encounter'
      }
    ]
  },
  {
    id: 'allergies',
    name: 'Allergies & Adverse Drug Reactions',
    iconName: 'AlertTriangle',
    description: 'Documented drug sensitivities, food allergies, and severe anaphylaxis risks',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'alg-penicillin',
        title: 'Penicillin & Beta-Lactam Derivatives',
        subtitle: 'Critical Anaphylaxis Risk • Severe Angioedema & Rash',
        badge: 'High Risk',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300'
      },
      {
        id: 'alg-sulfa',
        title: 'Sulfonamide (Sulfa) Antibiotics',
        subtitle: 'Moderate Urticaria & Cutaneous Rash',
        badge: 'Moderate',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300'
      },
      {
        id: 'alg-peanut',
        title: 'Peanuts & Tree Nuts',
        subtitle: 'Mild Oral Allergy Syndrome (Itching & Lip Swelling)',
        badge: 'Mild',
        badgeColor: 'bg-slate-100 text-slate-700 border-slate-300'
      }
    ]
  },
  {
    id: 'medications',
    name: 'Current Medications',
    iconName: 'Pill',
    description: 'Active daily prescription pharmaceuticals, dosages, frequencies, and durations',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'med-metoprolol',
        title: 'Metoprolol Tartrate 25mg',
        subtitle: '1 tablet daily (Morning after breakfast) • For Blood Pressure & Pulse',
        date: 'Active since Aug 2023'
      },
      {
        id: 'med-atorvastatin',
        title: 'Atorvastatin Calcium 20mg',
        subtitle: '1 tablet nightly (At bedtime) • For Lipid Optimization',
        date: 'Active since Sep 2024'
      },
      {
        id: 'med-zinc',
        title: 'Zinc Sulphate + Vitamin C 500mg',
        subtitle: '1 capsule daily with water • Micronutrient support',
        date: 'Active'
      }
    ]
  },
  {
    id: 'conditions',
    name: 'Chronic Conditions & Past Diagnoses',
    iconName: 'Activity',
    description: 'Documented chronic medical illnesses, long-term conditions, and clinical diagnoses',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'cnd-htn',
        title: 'Primary Essential Hypertension (ICD-10 I10)',
        subtitle: 'Controlled with beta-blocker therapy • Monitored quarterly',
        date: 'Diagnosed Aug 2023'
      },
      {
        id: 'cnd-dyslipidemia',
        title: 'Dyslipidemia / Hypercholesterolemia (ICD-10 E78.0)',
        subtitle: 'Controlled on Atorvastatin 20mg • Target LDL < 70 mg/dL',
        date: 'Diagnosed Sep 2024'
      },
      {
        id: 'cnd-bronchitis',
        title: 'Acute Viral Bronchitis (ICD-10 J20.9)',
        subtitle: 'Treated with bronchodilator & rest • Fully resolved',
        date: 'Encounter Oct 2026'
      }
    ]
  },
  {
    id: 'surgeries',
    name: 'Surgeries and Procedures',
    iconName: 'Scissors',
    description: 'Past operative history, invasive procedures, anesthetics, and surgical summaries',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'surg-appx',
        title: 'Laparoscopic Appendectomy',
        subtitle: 'Apollo Multispecialty Hospital New Delhi • Dr. K. Ramanathan, MS General Surgery',
        date: '14 Oct 2021',
        summary: 'Emergency laparoscopic excision for acute uncomplicated appendicitis. Uneventful recovery.'
      },
      {
        id: 'surg-knee',
        title: 'Left Knee Diagnostic & Partial Meniscectomy',
        subtitle: 'Max Super Speciality Hospital Saket • Dr. S. Sen, DNB Orthopedics',
        date: '22 Feb 2019',
        summary: 'Arthroscopic excision of degenerative medial meniscus tear. Full weight-bearing restored.'
      }
    ]
  },
  {
    id: 'labs',
    name: 'Lab Reports and Test Results',
    iconName: 'FlaskConical',
    description: 'Biochemical panels, hematology, lipid profiles, liver & renal panels, and urinalysis',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'lab-lipid-panel',
        title: 'Comprehensive Lipid & Metabolic Panel',
        subtitle: 'Metropolis Certified Healthcare Labs • Verified by Dr. M. Iyer, MD Pathologist',
        date: '10 Oct 2026',
        badge: 'Normal / Borderline',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      },
      {
        id: 'lab-cbc',
        title: 'Complete Blood Count (CBC) with Platelets',
        subtitle: 'Dr. Lal PathLabs New Delhi • Hemoglobin 14.8 g/dL, Platelets 260,000/µL',
        date: '15 Sep 2026',
        badge: 'Normal',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      },
      {
        id: 'lab-hba1c',
        title: 'Glycated Hemoglobin (HbA1c) & Fasting Plasma Glucose',
        subtitle: 'Apollo Diagnostics • HbA1c 5.6% (Non-Diabetic Range)',
        date: '28 Aug 2026',
        badge: 'Normal',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      },
      {
        id: 'lab-lft',
        title: 'Liver Function Panel (LFT) - SGOT, SGPT, Bilirubin',
        subtitle: 'Metropolis Healthcare • SGOT 28 U/L, SGPT 31 U/L, Total Bilirubin 0.8 mg/dL',
        date: '12 Jul 2026',
        badge: 'Normal',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      },
      {
        id: 'lab-kft',
        title: 'Kidney Function & Electrolytes (Serum Creatinine, BUN, Na/K)',
        subtitle: 'City Clinical Lab • Serum Creatinine 0.95 mg/dL, eGFR > 90 mL/min',
        date: '05 Jun 2026',
        badge: 'Normal',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      }
    ]
  },
  {
    id: 'prescriptions',
    name: 'Prescriptions & Doctor Notes',
    iconName: 'FileCheck2',
    description: 'Digital e-Prescriptions issued by licensed practitioners with treatment instructions',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'rx-siddiqui',
        title: 'Prescription: Dr. Ayesha Siddiqui, MD Internal Med',
        subtitle: 'Acute Viral URI • Azithromycin, Levocetirizine, Paracetamol',
        date: '02 Oct 2026 • 11:00 AM'
      },
      {
        id: 'rx-priya',
        title: 'Prescription: Dr. Priya Sharma, DM Cardiology',
        subtitle: 'Preventive Cardiology Assessment • Metoprolol 25mg, Atorvastatin 20mg',
        date: '15 Sep 2026'
      },
      {
        id: 'rx-patel',
        title: 'Prescription: Dr. Vikram Patel, MS Orthopedics',
        subtitle: 'Post-Workout Knee Strain • Collagen Peptides & Topical NSAID Gel',
        date: '20 May 2026'
      }
    ]
  },
  {
    id: 'imaging',
    name: 'Imaging (X-ray, MRI, Ultrasound, ECG)',
    iconName: 'Camera',
    description: 'Radiology studies, high-resolution DICOM scans, and specialist imaging reports',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'img-mri',
        title: '3T Brain MRI with Gadolinium Contrast',
        subtitle: 'Apollo Advanced Diagnostic Imaging • Verified by Dr. N. Rao, MD Radiologist',
        date: '18 Aug 2026',
        summary: 'No focal intracranial space occupying lesion or acute infarction detected. Normal ventricular system.'
      },
      {
        id: 'img-xray',
        title: 'Digital Chest X-Ray PA View',
        subtitle: 'City Scan & Diagnostic Center • Normal bronchovascular markings',
        date: '22 Sep 2026',
        summary: 'Both lung fields clear. Costophrenic angles sharp. Cardiac shadow normal size.'
      },
      {
        id: 'img-ecg',
        title: '12-Lead Resting Electrocardiogram (ECG)',
        subtitle: 'Max Healthcare Saket • Normal Sinus Rhythm at 72 bpm',
        date: '04 Oct 2026',
        summary: 'PR interval 158 ms, QRS duration 86 ms, QTc 418 ms. No ischemic ST-T abnormalities.'
      },
      {
        id: 'img-ultrasound',
        title: 'Whole Abdominal & Pelvic Ultrasound',
        subtitle: 'Precision Diagnostic Center • Liver, Gallbladder, Kidneys, Spleen normal',
        date: '14 Mar 2025',
        summary: 'Normal abdominal visceral anatomy. No cholelithiasis or nephrolithiasis.'
      }
    ]
  },
  {
    id: 'vaccinations',
    name: 'Vaccination & Immunization Records',
    iconName: 'ShieldPlus',
    description: 'Government certified immunization records and booster histories linked with Cowin/ABHA',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'vac-covid',
        title: 'COVID-19 Covishield (Oxford-AstraZeneca) - 3 Doses',
        subtitle: 'Final Precaution Dose administered • Cowin Beneficiary ID: 9810293847',
        date: 'Completed 12 Nov 2022'
      },
      {
        id: 'vac-hepb',
        title: 'Hepatitis B Recombinant Vaccine (3-Dose Schedule)',
        subtitle: 'Full immunity protective surface antibody titer (> 100 mIU/mL)',
        date: 'Administered 2018'
      },
      {
        id: 'vac-flu',
        title: 'Quadrivalent Influenza Vaccine (Northern Hemisphere Season)',
        subtitle: 'Annual seasonal preventative flu booster shot',
        date: '20 Aug 2026'
      },
      {
        id: 'vac-tt',
        title: 'Tetanus Toxoid (TT) Booster Injection',
        subtitle: 'Intramuscular dose following minor superficial scratch',
        date: '14 Oct 2024'
      }
    ]
  },
  {
    id: 'emergency_contacts',
    name: 'Emergency Contacts',
    iconName: 'PhoneCall',
    description: 'Designated next of kin and primary healthcare proxies for emergency notifications',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'emg-spouse',
        title: 'Pooja Sharma (Spouse / Primary Proxy)',
        subtitle: '+91 98201 99030 • 402 Lotus Apts, Mayur Vihar Phase 1, New Delhi',
        badge: 'Primary',
        badgeColor: 'bg-sky-100 text-sky-800 border-sky-300'
      },
      {
        id: 'emg-father',
        title: 'Ramesh Sharma (Father / Secondary)',
        subtitle: '+91 98201 99045 • Sector 14, Gurugram, Haryana',
        badge: 'Secondary',
        badgeColor: 'bg-slate-100 text-slate-700 border-slate-300'
      }
    ]
  },
  {
    id: 'insurance',
    name: 'Health Insurance Details',
    iconName: 'CreditCard',
    description: 'Active cashless health insurance policies, policy numbers, TPA cards, and coverage caps',
    defaultChecked: true,
    isSensitive: false,
    items: [
      {
        id: 'ins-star',
        title: 'Star Health Comprehensive Family Optima',
        subtitle: 'Policy #SH-99201-901 • ₹15,00,000 Sum Insured • Cashless Active',
        date: 'Valid till 30 Jun 2027'
      },
      {
        id: 'ins-pmjay',
        title: 'Ayushman Bharat PM-JAY Digital Gold Card',
        subtitle: 'ABHA Linked Beneficiary ID #AB-77402-2026 • Tier-1 Empaneled Hospitals',
        date: 'Lifetime Digital Card'
      }
    ]
  },
  {
    id: 'sensitive_mental_health',
    name: 'Mental Health & Psychotherapy Records',
    iconName: 'Brain',
    description: 'Confidential psychiatric assessments, clinical psychology counseling, and session notes',
    defaultChecked: false, // Sensitive: unchecked by default!
    isSensitive: true,
    items: [
      {
        id: 'smh-cbt',
        title: 'Cognitive Behavioral Therapy (CBT) Consultation Notes',
        subtitle: 'Dr. Ananya Roy, PhD Clinical Psychology • 4 Sessions Completed',
        date: 'Sep - Nov 2025',
        summary: 'Private behavioral assessment for work-related fatigue and stress management. Normal affect.'
      },
      {
        id: 'smh-sleep',
        title: 'Sleep Hygiene Assessment & Circadian Diary',
        subtitle: 'Behavioral sleep optimization protocol without pharmacotherapy',
        date: 'Dec 2025'
      }
    ]
  },
  {
    id: 'sensitive_reproductive',
    name: 'Reproductive & Sexual Health History',
    iconName: 'HeartHandshake',
    description: 'Confidential reproductive health checkups, urology screenings, and fertility assessments',
    defaultChecked: false, // Sensitive: unchecked by default!
    isSensitive: true,
    items: [
      {
        id: 'srh-consult',
        title: 'Confidential Reproductive Health & Wellness Panel',
        subtitle: 'Apollo Fertility & Urology Center • Routine Pre-Marital Health Check',
        date: '14 May 2024',
        summary: 'Comprehensive hormonal, infectious screen, and ultrasound evaluation. All parameters normal.'
      }
    ]
  }
];

export const DEFAULT_RECIPIENTS: RecipientEntity[] = [
  {
    id: 'hosp-del-101',
    name: 'Apollo Multispecialty Hospital',
    type: 'hospital',
    specialtyOrType: 'Tertiary Care & Emergency Multispecialty',
    affiliationOrAddress: 'Sarita Vihar, Mathura Road, New Delhi 110076',
    avatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=200',
    rating: 4.8,
    phone: '+91 11 2692 5858',
    verified: true,
    registrationId: 'HOSP-DEL-101'
  },
  {
    id: 'doc-1',
    name: 'Dr. Rajesh Sharma',
    type: 'doctor',
    specialtyOrType: 'Consultant Interventional Cardiologist',
    affiliationOrAddress: 'Fortis Escorts Heart Institute, Okhla, New Delhi',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
    phone: '+91 98101 23456',
    verified: true,
    registrationId: 'DMC-CARD-1029'
  },
  {
    id: 'doc-3',
    name: 'Dr. Ayesha Siddiqui',
    type: 'doctor',
    specialtyOrType: 'Senior Consultant Internal Medicine',
    affiliationOrAddress: 'Apollo Clinic & Diagnostic Center, GK-II, New Delhi',
    avatar: 'https://images.unsplash.com/photo-1594824813568-4506e5720078?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
    phone: '+91 98188 77665',
    verified: true,
    registrationId: 'MCI-MED-4482'
  },
  {
    id: 'doc-2',
    name: 'Dr. Priya Sharma',
    type: 'doctor',
    specialtyOrType: 'Senior Neurologist & Stroke Specialist',
    affiliationOrAddress: 'Max Super Speciality Hospital, Saket, New Delhi',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
    rating: 4.8,
    phone: '+91 98765 43210',
    verified: true,
    registrationId: 'DMC-NEURO-8891'
  },
  {
    id: 'doc-4',
    name: 'Dr. Vikram Patel',
    type: 'doctor',
    specialtyOrType: 'Consultant Orthopedic & Joint Surgeon',
    affiliationOrAddress: 'Care Multispecialty Hospital, Green Park, New Delhi',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
    rating: 4.7,
    phone: '+91 98112 34567',
    verified: true,
    registrationId: 'DMC-ORTHO-3392'
  },
  {
    id: 'hosp-max-202',
    name: 'Max Super Speciality Hospital',
    type: 'hospital',
    specialtyOrType: 'Comprehensive Multispecialty & Oncology Center',
    affiliationOrAddress: '1, 2 Press Enclave Marg, Saket, New Delhi 110017',
    avatar: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=200',
    rating: 4.7,
    phone: '+91 11 2651 5050',
    verified: true,
    registrationId: 'HOSP-MAX-202'
  },
  {
    id: 'hosp-aiims-404',
    name: 'AIIMS New Delhi',
    type: 'hospital',
    specialtyOrType: 'Apex National Medical Institute & Research Hospital',
    affiliationOrAddress: 'Ansari Nagar, New Delhi 110029',
    avatar: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
    phone: '+91 11 2658 8500',
    verified: true,
    registrationId: 'HOSP-AIIMS-404'
  }
];

export const INITIAL_PATIENT_CONSENTS: PatientConsentGrant[] = [
  {
    id: 'consent-hosp-apollo',
    patientId: 'patient-arjun-01',
    recipientId: 'hosp-del-101',
    recipientName: 'Apollo Multispecialty Hospital',
    recipientType: 'hospital',
    recipientSpecialty: 'Tertiary Care & Emergency Multispecialty',
    recipientAvatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=200',
    grantedAt: '2026-10-15 10:30 AM',
    expiryOption: '30_days',
    expiresAt: '14 Nov 2026, 11:59 PM',
    status: 'active',
    permittedCategories: {
      basic_info: true,
      allergies: true,
      medications: true,
      conditions: true,
      surgeries: true,
      labs: true,
      prescriptions: true,
      imaging: true,
      vaccinations: true,
      emergency_contacts: true,
      insurance: true,
      sensitive_mental_health: false,
      sensitive_reproductive: false
    },
    permittedItems: {
      basic_info: ['bi-identity', 'bi-blood', 'bi-abha', 'bi-vitals'],
      allergies: ['alg-penicillin', 'alg-sulfa', 'alg-peanut'],
      medications: ['med-metoprolol', 'med-atorvastatin', 'med-zinc'],
      conditions: ['cnd-htn', 'cnd-dyslipidemia', 'cnd-bronchitis'],
      surgeries: ['surg-appx', 'surg-knee'],
      labs: ['lab-lipid-panel', 'lab-cbc', 'lab-hba1c', 'lab-lft', 'lab-kft'],
      prescriptions: ['rx-siddiqui', 'rx-priya', 'rx-patel'],
      imaging: ['img-mri', 'img-xray', 'img-ecg', 'img-ultrasound'],
      vaccinations: ['vac-covid', 'vac-hepb', 'vac-flu', 'vac-tt'],
      emergency_contacts: ['emg-spouse', 'emg-father'],
      insurance: ['ins-star', 'ins-pmjay'],
      sensitive_mental_health: [],
      sensitive_reproductive: []
    },
    lastModifiedAt: '2026-10-15 10:30 AM',
    confirmedVia: 'OTP'
  },
  {
    id: 'consent-doc-rajesh',
    patientId: 'patient-arjun-01',
    recipientId: 'doc-1',
    recipientName: 'Dr. Rajesh Sharma',
    recipientType: 'doctor',
    recipientSpecialty: 'Consultant Interventional Cardiologist',
    recipientAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    grantedAt: '2026-10-12 04:15 PM',
    expiryOption: '7_days',
    expiresAt: '19 Oct 2026, 11:59 PM',
    status: 'active',
    permittedCategories: {
      basic_info: true,
      allergies: true,
      medications: true,
      conditions: true,
      surgeries: false, // Not shared
      labs: true, // Only lipid and CBC shared
      prescriptions: true,
      imaging: true, // Only ECG shared
      vaccinations: false,
      emergency_contacts: true,
      insurance: false,
      sensitive_mental_health: false,
      sensitive_reproductive: false
    },
    permittedItems: {
      basic_info: ['bi-identity', 'bi-blood', 'bi-vitals'],
      allergies: ['alg-penicillin', 'alg-sulfa'],
      medications: ['med-metoprolol', 'med-atorvastatin'],
      conditions: ['cnd-htn', 'cnd-dyslipidemia'],
      surgeries: [],
      labs: ['lab-lipid-panel', 'lab-cbc'],
      prescriptions: ['rx-priya'],
      imaging: ['img-ecg'],
      vaccinations: [],
      emergency_contacts: ['emg-spouse'],
      insurance: [],
      sensitive_mental_health: [],
      sensitive_reproductive: []
    },
    lastModifiedAt: '2026-10-12 04:15 PM',
    confirmedVia: 'OTP'
  }
];
