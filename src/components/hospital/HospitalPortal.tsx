import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import {
  Building2,
  ShieldCheck,
  Search,
  KeyRound,
  UserCheck,
  FileText,
  FlaskConical,
  Pill,
  Calendar,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Download,
  Eye,
  Plus,
  RefreshCw,
  LogOut,
  ChevronRight,
  Droplet,
  HeartPulse,
  Activity,
  FileCheck2,
  Lock,
  Smartphone,
  Send,
  Printer,
  Sparkles,
  Stethoscope,
  XCircle,
  FilePlus2,
  Hospital
} from 'lucide-react';
import { INITIAL_PATIENT_USERS } from '../../mock/mockData';

interface LabParameter {
  name: string;
  value: string;
  unit: string;
  range: string;
  status: 'normal' | 'high' | 'low';
}

interface MockLabReport {
  id: string;
  title: string;
  category: 'Blood tests' | 'Radiology' | 'Metabolic' | 'Cardiology';
  facility: string;
  date: string;
  verifiedBy: string;
  parameters: LabParameter[];
  impression?: string;
  pdfFilename: string;
}

interface MockPrescriptionItem {
  id: string;
  doctorName: string;
  specialty: string;
  hospital: string;
  date: string;
  diagnosis: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  advice: string;
}

interface MockMedicalRecord {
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

const DEMO_LAB_REPORTS: MockLabReport[] = [
  {
    id: 'lab-rep-1',
    title: 'Complete Blood Count (CBC) with Differential & ESR',
    category: 'Blood tests',
    facility: 'Apollo Central Pathology & Diagnostics',
    date: '14 Oct 2026',
    verifiedBy: 'Dr. Suresh Varma, MD (Pathology)',
    pdfFilename: 'CBC_Report_ArjunSharma_Oct2026.pdf',
    impression: 'Mild reactive changes. Normal platelet counts and hemoglobin levels.',
    parameters: [
      { name: 'Hemoglobin (Hb)', value: '14.8', unit: 'g/dL', range: '13.5 - 17.5', status: 'normal' },
      { name: 'Total Leukocyte Count (WBC)', value: '7,200', unit: '/µL', range: '4,000 - 11,000', status: 'normal' },
      { name: 'Platelet Count', value: '240,000', unit: '/µL', range: '150,000 - 450,000', status: 'normal' },
      { name: 'RBC Count', value: '4.9', unit: 'million/µL', range: '4.5 - 5.9', status: 'normal' },
      { name: 'Packed Cell Volume (PCV)', value: '44.2', unit: '%', range: '40 - 52', status: 'normal' },
      { name: 'Erythrocyte Sedimentation Rate (ESR)', value: '8', unit: 'mm/1st hr', range: '0 - 15', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-2',
    title: 'Comprehensive Lipid & Metabolic Panel',
    category: 'Metabolic',
    facility: 'Metropolis Certified Healthcare Lab',
    date: '10 Oct 2026',
    verifiedBy: 'Dr. Neha Kulkarni, MD (Biochemistry)',
    pdfFilename: 'Lipid_Panel_ArjunSharma_Oct2026.pdf',
    impression: 'Lipid profile is within target range with lifestyle and statin compliance. Glycemic indices normal.',
    parameters: [
      { name: 'Total Cholesterol', value: '182', unit: 'mg/dL', range: '< 200 Desirable', status: 'normal' },
      { name: 'Triglycerides', value: '138', unit: 'mg/dL', range: '< 150 Normal', status: 'normal' },
      { name: 'HDL Cholesterol (Good)', value: '48', unit: 'mg/dL', range: '> 40 Optimal', status: 'normal' },
      { name: 'LDL Cholesterol (Calculated)', value: '106', unit: 'mg/dL', range: '< 100 Optimal, 100-129 Near', status: 'normal' },
      { name: 'HbA1c Glycated Hemoglobin', value: '5.5', unit: '%', range: '< 5.7 Non-diabetic', status: 'normal' },
      { name: 'Fasting Blood Glucose', value: '92', unit: 'mg/dL', range: '70 - 99 Normal', status: 'normal' },
      { name: 'Serum Creatinine', value: '0.9', unit: 'mg/dL', range: '0.7 - 1.3 Normal', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-3',
    title: 'Digital Chest X-Ray (PA View)',
    category: 'Radiology',
    facility: 'Mahajan Imaging & Diagnostic Center',
    date: '28 Sep 2026',
    verifiedBy: 'Dr. Vivek Mehra, MD (Radiodiagnosis)',
    pdfFilename: 'Chest_XRay_PA_ArjunSharma.pdf',
    impression: 'Normal lung parenchyma and bronchovascular markings. Normal cardiac silhouette. Both costophrenic angles are clear.',
    parameters: [
      { name: 'Bilateral Lung Fields', value: 'Clear', unit: '-', range: 'Normal', status: 'normal' },
      { name: 'Cardiothoracic Ratio (CTR)', value: '0.45', unit: 'ratio', range: '< 0.50 Normal', status: 'normal' },
      { name: 'Costophrenic Angles', value: 'Sharp & Clear', unit: '-', range: 'Clear', status: 'normal' },
      { name: 'Hilar Architecture', value: 'Normal', unit: '-', range: 'Normal', status: 'normal' }
    ]
  },
  {
    id: 'lab-rep-4',
    title: 'High Resolution 3 Tesla MRI Brain (Plain + Contrast)',
    category: 'Radiology',
    facility: 'Mahajan Advanced Neuro-Imaging Institute',
    date: '12 Aug 2026',
    verifiedBy: 'Dr. Ananya Roy, DNB (Neuroradiology)',
    pdfFilename: 'Brain_MRI_3T_ArjunSharma.pdf',
    impression: 'No evidence of acute intracranial hemorrhage or territorial infarction. Ventricular system and basilar cisterns are unremarkable.',
    parameters: [
      { name: 'Cerebral Parenchyma', value: 'Unremarkable', unit: '-', range: 'Normal', status: 'normal' },
      { name: 'Ventricular System', value: 'Symmetrical / Normal', unit: '-', range: 'Normal', status: 'normal' },
      { name: 'Diffusion Weighted Scan (DWI)', value: 'No restriction', unit: '-', range: 'Negative', status: 'normal' },
      { name: 'Intracranial Vasculature', value: 'Patent', unit: '-', range: 'Patent', status: 'normal' }
    ]
  }
];

const DEMO_PRESCRIPTIONS: MockPrescriptionItem[] = [
  {
    id: 'rx-2026-001',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Senior Consultant Cardiologist',
    hospital: 'Apollo Heart Institute, New Delhi',
    date: '15 Sep 2026',
    diagnosis: 'Mild Essential Hypertension & Cardiovascular Risk Prophylaxis',
    medications: [
      { name: 'Telmisartan 40mg (Telma 40)', dosage: '1 Tab', frequency: 'Once daily (Morning after breakfast)', duration: '90 Days', instructions: 'Monitor BP weekly. Target < 130/80 mmHg' },
      { name: 'Atorvastatin 20mg (Atorva 20)', dosage: '1 Tab', frequency: 'Once daily (Night at bedtime)', duration: '90 Days', instructions: 'Lipid reduction; avoid grapefruit' },
      { name: 'Omega-3 Fish Oil 1000mg', dosage: '1 Softgel', frequency: 'Once daily with meals', duration: '60 Days', instructions: 'Cardioprotective dietary supplement' }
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
    medications: [
      { name: 'Paracetamol 650mg (Dolo 650)', dosage: '1 Tab', frequency: 'Thrice daily (TDS) as needed', duration: '5 Days', instructions: 'Take only if temperature > 99.5°F or body aches' },
      { name: 'Montelukast 10mg + Levocetirizine 5mg', dosage: '1 Tab', frequency: 'Once daily at night (HS)', duration: '7 Days', instructions: 'Relieves allergic rhinitis and dry nighttime cough' },
      { name: 'Vitamin C + Zinc Chewable 500mg', dosage: '1 Chewable', frequency: 'Once daily', duration: '15 Days', instructions: 'Immune support' }
    ],
    advice: 'Steam inhalation twice daily. Adequate oral hydration (min 2.5 Liters/day). Review if fever persists beyond 5 days.'
  }
];

const DEMO_PAST_RECORDS: MockMedicalRecord[] = [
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

export const HospitalPortal: React.FC = () => {
  const { setRole, showToast } = usePlatform();

  // Selected Hospital Context
  const [selectedHospital, setSelectedHospital] = useState('Apollo Multispecialty Hospital, New Delhi');
  const [selectedDept, setSelectedDept] = useState('Emergency & General OPD');

  // Lookup & OTP State
  const [patientIdInput, setPatientIdInput] = useState('91-8849-2011-4029'); // Default pre-fill with Arjun's ABHA
  const [otpSent, setOtpSent] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showSmsBanner, setShowSmsBanner] = useState(false);

  // Active Patient Record (Default Arjun Sharma)
  const defaultPatient = INITIAL_PATIENT_USERS[0]; // Arjun Sharma
  const [activePatient, setActivePatient] = useState(defaultPatient);

  // Portal Navigation Tabs inside Dossier
  const [activeTab, setActiveTab] = useState<'overview' | 'records' | 'labs' | 'prescriptions' | 'encounter'>('overview');

  // Modals
  const [viewingLabReport, setViewingLabReport] = useState<MockLabReport | null>(null);
  const [viewingPrescription, setViewingPrescription] = useState<MockPrescriptionItem | null>(null);
  const [viewingRecord, setViewingRecord] = useState<MockMedicalRecord | null>(null);

  // New Clinical Note Form
  const [newChiefComplaint, setNewChiefComplaint] = useState('');
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newPrescribedRx, setNewPrescribedRx] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ id: string; doctor: string; date: string; notes: string; diagnosis: string }[]>([]);

  // 1. Handle Send OTP
  const handleSendOtp = () => {
    if (!patientIdInput.trim()) {
      showToast('warning', 'Input Required', 'Please enter a Patient ID, ABHA Number, or Mobile Number.');
      return;
    }

    // Match patient from initial patient users
    const query = patientIdInput.trim().toLowerCase();
    const matched = INITIAL_PATIENT_USERS.find(p => 
      p.id.toLowerCase() === query || 
      p.phone.replace(/[\s-]/g, '').includes(query.replace(/[\s-]/g, '')) ||
      (p.abhaId && p.abhaId.toLowerCase().includes(query)) ||
      p.name.toLowerCase().includes(query)
    ) || defaultPatient;

    setActivePatient(matched);

    // Generate simulated 6-digit OTP
    const generatedOtp = '482910';
    setSimulatedOtp(generatedOtp);
    setOtpSent(true);
    setShowSmsBanner(true);
    setEnteredOtp('');

    showToast('info', 'Consent Request Dispatched', `SMS with 6-digit OTP sent to patient's mobile ${matched.phone}`);
  };

  // 2. Handle Verify OTP
  const handleVerifyOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!enteredOtp || enteredOtp.trim().length < 6) {
      showToast('warning', 'Invalid OTP', 'Please enter the 6-digit verification OTP received on mobile.');
      return;
    }

    if (enteredOtp.trim() !== simulatedOtp && enteredOtp.trim() !== '482910') {
      showToast('error', 'OTP Verification Failed', 'The OTP entered is incorrect or expired. Please check SMS.');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsUnlocked(true);
      setShowSmsBanner(false);
      showToast('success', 'Access Granted: Patient EHR Unlocked', `Verified via OTP. Full clinical records for ${activePatient.name} are now accessible.`);
    }, 600);
  };

  // Quick Auto-Fill OTP
  const handleQuickFillOtp = () => {
    setEnteredOtp(simulatedOtp || '482910');
  };

  // Quick select patient chip
  const handleSelectPatientChip = (pat: typeof defaultPatient) => {
    setActivePatient(pat);
    setPatientIdInput(pat.abhaId || pat.phone);
    setOtpSent(false);
    setIsUnlocked(false);
  };

  // Lock / Revoke Access
  const handleLockSession = () => {
    setIsUnlocked(false);
    setOtpSent(false);
    setEnteredOtp('');
    setShowSmsBanner(false);
    showToast('info', 'Session Ended', 'Patient records locked in compliance with ABDM privacy policies.');
  };

  // Save new clinical encounter note
  const handleSaveEncounterNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiagnosis.trim() || !newChiefComplaint.trim()) {
      showToast('warning', 'Incomplete Note', 'Please provide both Chief Complaint and Clinical Diagnosis.');
      return;
    }

    const newNote = {
      id: `enc-${Date.now()}`,
      doctor: 'Dr. Raman Singhania, CMO',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      notes: `${newChiefComplaint}. Rx: ${newPrescribedRx || 'Conservative management advised.'}`,
      diagnosis: newDiagnosis
    };

    setSavedNotes([newNote, ...savedNotes]);
    setNewChiefComplaint('');
    setNewDiagnosis('');
    setNewPrescribedRx('');
    showToast('success', 'Clinical Note Recorded', 'Encounter summary saved and synced to Patient ABHA Health Locker.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">

      {/* Top Simulated SMS Alert (Floating representation of the Patient's Phone SMS) */}
      {showSmsBanner && (
        <div className="sticky top-16 z-40 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white px-4 py-3 shadow-xl border-b border-indigo-500/30 animate-in slide-in-from-top-4 duration-300">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <Smartphone className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                    Simulated SMS Notification • {activePatient.phone}
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Delivered
                  </span>
                </div>
                <p className="text-xs text-slate-200 mt-0.5 font-mono">
                  &ldquo;Prancura Health: <strong>{selectedHospital.split(',')[0]}</strong> requests access to your medical records. Your verification OTP is <strong className="text-amber-400 text-sm tracking-widest bg-amber-400/10 px-1.5 py-0.5 rounded">{simulatedOtp || '482910'}</strong>. Valid for 10 mins.&rdquo;
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleQuickFillOtp}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Auto-Fill OTP ({simulatedOtp || '482910'})</span>
              </button>
              <button
                onClick={() => setShowSmsBanner(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
                title="Dismiss banner"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hospital Workspace Header */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            
            {/* Hospital Branding & Context */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 text-white flex items-center justify-center shadow-sm flex-shrink-0">
                <Building2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold text-slate-900 tracking-tight">
                    {selectedHospital}
                  </h1>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    NABH Accredited EHR Gateway
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                  <span className="flex items-center gap-1">
                    <Stethoscope className="w-3.5 h-3.5 text-teal-600" />
                    Duty Officer: <strong>Dr. Raman Singhania, CMO</strong>
                  </span>
                  <span>•</span>
                  <span className="text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    {selectedDept}
                  </span>
                </div>
              </div>
            </div>

            {/* Hospital Facility Quick Switcher & Controls */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <select
                value={selectedHospital}
                onChange={(e) => setSelectedHospital(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="Apollo Multispecialty Hospital, New Delhi">Apollo Multispecialty Hospital, New Delhi</option>
                <option value="Fortis Memorial Research Institute, Gurugram">Fortis Memorial Research Institute, Gurugram</option>
                <option value="Max Super Speciality Hospital, Saket">Max Super Speciality Hospital, Saket</option>
                <option value="City Care Hospital & Trauma Center">City Care Hospital & Trauma Center</option>
              </select>

              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="Emergency & General OPD">Emergency & General OPD</option>
                <option value="Inpatient Ward & Admissions">Inpatient Ward & Admissions</option>
                <option value="Cardiology & Critical Care">Cardiology & Critical Care</option>
                <option value="Diagnostics & Pathology Desk">Diagnostics & Pathology Desk</option>
              </select>

              {isUnlocked && (
                <button
                  onClick={handleLockSession}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-200 text-slate-600 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Close current patient session"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock Session</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* ======================================================== */}
        {/* STEP 1: PATIENT LOOKUP & OTP CONSENT GATEWAY (IF LOCKED) */}
        {/* ======================================================== */}
        {!isUnlocked ? (
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Main Gateway Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-500/10 to-sky-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                
                {/* Header Title */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center">
                        <KeyRound className="w-4 h-4 stroke-[2.5]" />
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                        Patient Electronic Health Record (EHR) Gateway
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-xl">
                      In compliance with the <strong>National Digital Health Mission (ABDM)</strong> &amp; patient data protection laws, health records can only be retrieved upon patient authorization via one-time SMS OTP.
                    </p>
                  </div>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-slate-500" />
                    ABHA FHIR Compliant
                  </span>
                </div>

                {/* Pre-fill Quick Demo Patient Chips */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Quick Demo Patients:
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {INITIAL_PATIENT_USERS.slice(0, 3).map((pat) => (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() => handleSelectPatientChip(pat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                          activePatient.id === pat.id
                            ? 'bg-teal-50 text-teal-800 border-teal-300 shadow-2xs ring-1 ring-teal-400'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        <img
                          src={pat.avatar}
                          alt={pat.name}
                          className="w-5 h-5 rounded-full object-cover border border-slate-300"
                        />
                        <span>{pat.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({pat.bloodGroup})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step A: Identifier Input & Request OTP */}
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    Enter Patient ID, ABHA Number, or Registered Mobile Number:
                  </label>
                  
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                        <Search className="w-4 h-4 text-teal-600" />
                      </div>
                      <input
                        type="text"
                        value={patientIdInput}
                        onChange={(e) => {
                          setPatientIdInput(e.target.value);
                          setOtpSent(false);
                        }}
                        placeholder="e.g. 91-8849-2011-4029 or +91 98765 43210 or PAT-101"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-xs font-medium text-slate-800"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="px-5 py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer flex-shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{otpSent ? 'Resend OTP' : 'Request Consent & Send OTP'}</span>
                    </button>
                  </div>
                </div>

                {/* Step B: OTP Input Card (Shown after OTP is sent) */}
                {otpSent && (
                  <div className="mt-5 p-5 rounded-2xl bg-gradient-to-br from-teal-50/70 via-sky-50/50 to-indigo-50/50 border border-teal-200 space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-teal-900">
                        <ShieldCheck className="w-4 h-4 text-teal-600" />
                        <span>OTP Verification Sent to {activePatient.name}&apos;s Mobile ({activePatient.phone})</span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        Valid for 10:00 mins
                      </span>
                    </div>

                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold text-slate-700">
                            Enter 6-Digit Consent OTP:
                          </label>
                          <button
                            type="button"
                            onClick={handleQuickFillOtp}
                            className="text-[11px] font-bold text-teal-700 hover:text-teal-900 underline cursor-pointer"
                          >
                            Quick Demo: Auto-Fill OTP (482910)
                          </button>
                        </div>

                        <div className="relative">
                          <input
                            type="text"
                            maxLength={6}
                            value={enteredOtp}
                            onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                            placeholder="• • • • • •"
                            className="w-full text-center tracking-[0.5em] text-lg font-mono font-bold py-3 px-4 rounded-2xl bg-white border border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-inner text-slate-800"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <p className="text-[11px] text-slate-500">
                          Patient must verbally provide the OTP sent via SMS to their mobile device.
                        </p>

                        <button
                          type="submit"
                          disabled={isVerifying || enteredOtp.length < 6}
                          className="px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                        >
                          {isVerifying ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4" />
                          )}
                          <span>{isVerifying ? 'Verifying with ABDM...' : 'Verify OTP & Unlock Patient EHR'}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Features Highlights Footer */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-600 flex-shrink-0" />
                    <span>Past Discharge Summaries &amp; Notes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-teal-600 flex-shrink-0" />
                    <span>Verified Pathology &amp; MRI Scans</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                    <span>Active Prescriptions &amp; Drug History</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Security Guarantee Card */}
            <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-teal-600 flex-shrink-0" />
                <span>
                  <strong>ABDM Tier-1 Secure Interface:</strong> Access is logged in the patient&apos;s personal ABHA audit trail. Records remain encrypted and accessible only for this clinical session.
                </span>
              </div>
            </div>

          </div>
        ) : (
          /* ======================================================== */
          /* STEP 2: FULL UNLOCKED PATIENT DOSSIER & RECORDS INTERFACE */
          /* ======================================================== */
          <div className="space-y-6 animate-in fade-in duration-300">

            {/* Patient Master Demographics Card */}
            <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                {/* Profile & Vital Identifiers */}
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl border-2 border-white/40 overflow-hidden bg-slate-800 flex-shrink-0 shadow-md">
                    <img
                      src={activePatient.avatar}
                      alt={activePatient.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl font-bold tracking-tight text-white">
                        {activePatient.name}
                      </h2>
                      <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-200 text-xs font-extrabold border border-red-400/30 flex items-center gap-1">
                        <Droplet className="w-3 h-3 fill-red-400 text-red-400" />
                        Blood Group: {activePatient.bloodGroup}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        EHR Unlocked
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-teal-100 flex-wrap">
                      <span>Age: <strong>{activePatient.age} Yrs</strong> ({activePatient.gender})</span>
                      <span>•</span>
                      <span>Patient ID: <strong className="font-mono text-white">{activePatient.id}</strong></span>
                      <span>•</span>
                      <span>ABHA ID: <strong className="font-mono text-teal-200">{activePatient.abhaId}</strong></span>
                      <span>•</span>
                      <span>Phone: <strong>{activePatient.phone}</strong></span>
                    </div>

                    <div className="flex items-center gap-2 pt-1 text-[11px] text-teal-200/90 flex-wrap">
                      <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/15">
                        🛡️ Insurance: Prancura Comprehensive Shield (₹10,00,000 Cashless)
                      </span>
                      <span className="bg-amber-500/20 text-amber-200 px-2 py-0.5 rounded-md border border-amber-400/30">
                        ⚠️ Allergy: Penicillin / Amoxicillin
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vitals & Quick Actions */}
                <div className="flex flex-col sm:flex-row md:flex-col items-end justify-between gap-3 flex-shrink-0">
                  <div className="grid grid-cols-3 gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/10 text-center w-full sm:w-auto">
                    <div className="px-3 py-1">
                      <span className="text-[10px] text-teal-200 uppercase font-bold">BP</span>
                      <p className="text-xs font-extrabold text-white">120/80</p>
                    </div>
                    <div className="px-3 py-1 border-x border-white/10">
                      <span className="text-[10px] text-teal-200 uppercase font-bold">Pulse</span>
                      <p className="text-xs font-extrabold text-white">72 bpm</p>
                    </div>
                    <div className="px-3 py-1">
                      <span className="text-[10px] text-teal-200 uppercase font-bold">SpO2</span>
                      <p className="text-xs font-extrabold text-white">98%</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => alert(`Printing comprehensive Clinical Dossier for ${activePatient.name}...`)}
                      className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Summary</span>
                    </button>
                    <button
                      onClick={handleLockSession}
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Lock / Switch</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Dossier Navigation Tabs */}
            <div className="bg-white rounded-2xl p-1.5 border border-slate-200 shadow-xs flex items-center gap-1 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex-1 min-w-[130px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Activity className="w-4 h-4" />
                <span>Overview &amp; Vitals</span>
              </button>

              <button
                onClick={() => setActiveTab('records')}
                className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'records'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Past Medical Records ({DEMO_PAST_RECORDS.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('labs')}
                className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'labs'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <FlaskConical className="w-4 h-4" />
                <span>Lab Reports &amp; Scans ({DEMO_LAB_REPORTS.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`flex-1 min-w-[150px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'prescriptions'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Pill className="w-4 h-4" />
                <span>Prescriptions &amp; Rx ({DEMO_PRESCRIPTIONS.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('encounter')}
                className={`flex-1 min-w-[160px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'encounter'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <FilePlus2 className="w-4 h-4 text-teal-400" />
                <span>Today&apos;s Encounter Desk</span>
              </button>
            </div>

            {/* ======================================================== */}
            {/* TAB 1: OVERVIEW & VITALS */}
            {/* ======================================================== */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Critical Alerts Banner */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
                    <div className="flex items-center gap-2 text-amber-800 text-xs font-bold">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Documented Drug Hypersensitivities</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-2">
                      Penicillin Group &amp; Amoxicillin
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Reported moderate to severe urticaria and dyspnea. Avoid beta-lactam class antibiotics.
                    </p>
                  </div>

                  <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200">
                    <div className="flex items-center gap-2 text-sky-800 text-xs font-bold">
                      <HeartPulse className="w-4 h-4 text-sky-600" />
                      <span>Cardiovascular Baseline</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-2">
                      Stage 1 Essential Hypertension (Controlled)
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      On Telmisartan 40mg once daily. Resting blood pressure maintains under 125/82 mmHg.
                    </p>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200">
                    <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Health Insurance Pre-Auth</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-2">
                      Prancura Health Shield #PRAN-100293
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      ₹10,00,000 Sum Insured. 100% Cashless network verified at Apollo Hospital.
                    </p>
                  </div>
                </div>

                {/* Patient Health Vitals Summary */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    Vital Signs &amp; Anthropometry (Recorded: Today, OPD Desk)
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Blood Pressure</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">120 / 80</p>
                      <span className="text-[10px] text-emerald-600 font-bold">Optimal</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Heart Rate</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">72 bpm</p>
                      <span className="text-[10px] text-emerald-600 font-bold">Regular rhythm</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">SpO2 (Pulse Ox)</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">98 %</p>
                      <span className="text-[10px] text-emerald-600 font-bold">Room air</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Body Temp</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">98.4 °F</p>
                      <span className="text-[10px] text-emerald-600 font-bold">Afebrile</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Fasting Glucose</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">92 mg/dL</p>
                      <span className="text-[10px] text-emerald-600 font-bold">Euglycemic</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Weight / BMI</span>
                      <p className="text-base font-extrabold text-slate-800 mt-1">74 kg</p>
                      <span className="text-[10px] text-slate-500 font-bold">BMI: 22.8 kg/m²</span>
                    </div>
                  </div>
                </div>

                {/* Patient Encounter Timeline */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Recent Medical Timeline across Ecosystem
                    </h3>
                    <span className="text-xs font-semibold text-teal-600">Cross-Hospital Consolidated</span>
                  </div>

                  <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 py-2">
                    {DEMO_PAST_RECORDS.map((item, i) => (
                      <div key={i} className="relative pl-6">
                        <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-teal-600 border-2 border-white shadow-xs" />
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 hover:border-teal-300 transition-all">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-900">{item.diagnosis}</span>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                                  {item.type}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 mt-1">
                                <strong>{item.hospitalName}</strong> • {item.doctorName} ({item.specialty})
                              </p>
                              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                                {item.summary}
                              </p>
                            </div>
                            <span className="text-[11px] font-semibold text-slate-400 flex-shrink-0">
                              {item.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 2: PAST MEDICAL RECORDS & DISCHARGE SUMMARIES */}
            {/* ======================================================== */}
            {activeTab === 'records' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Hospital Admissions &amp; Clinical Discharge Records</h3>
                    <p className="text-xs text-slate-500">Official hospital discharge summaries, clinical notes and ICD-10 codings</p>
                  </div>
                  <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-xl border border-teal-200">
                    {DEMO_PAST_RECORDS.length} Verified Records
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {DEMO_PAST_RECORDS.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card hover:border-teal-300 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0 border border-teal-200">
                            <FileText className="w-6 h-6 stroke-[2]" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-bold text-slate-900">{rec.diagnosis}</h4>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                                {rec.type}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400">
                                {rec.icdCode}
                              </span>
                            </div>

                            <p className="text-xs text-slate-600 mt-1">
                              <strong>{rec.hospitalName}</strong> • Attending: {rec.doctorName} ({rec.specialty})
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              Encounter Date: {rec.date}
                            </p>

                            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700 space-y-1.5">
                              <p><strong>Clinical Summary:</strong> {rec.summary}</p>
                              <p><strong>Treatment Administered:</strong> {rec.treatmentGiven}</p>
                              <p><strong>Discharge Advice:</strong> {rec.dischargeAdvice}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end gap-2 flex-shrink-0 mt-3 sm:mt-0">
                          <button
                            onClick={() => setViewingRecord(rec)}
                            className="px-3.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Full Record</span>
                          </button>
                          <button
                            onClick={() => alert(`Downloading signed discharge summary for ${rec.id}...`)}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 3: LAB REPORTS & DIAGNOSTIC SCANS */}
            {/* ======================================================== */}
            {activeTab === 'labs' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Diagnostic Laboratory Pathology &amp; Radiology Scans</h3>
                    <p className="text-xs text-slate-500">Cross-network diagnostic tests verified by licensed clinical pathologists</p>
                  </div>
                  <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-xl border border-teal-200">
                    {DEMO_LAB_REPORTS.length} Diagnostic Reports
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {DEMO_LAB_REPORTS.map((lab) => (
                    <div
                      key={lab.id}
                      className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card flex flex-col justify-between hover:border-teal-300 transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0 border border-teal-200">
                              <FlaskConical className="w-5 h-5 stroke-[2]" />
                            </div>
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
                                {lab.category}
                              </span>
                              <h4 className="text-xs font-bold text-slate-900 mt-1 line-clamp-1">{lab.title}</h4>
                              <p className="text-[11px] text-slate-500">{lab.facility}</p>
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold text-slate-400 flex-shrink-0">
                            {lab.date}
                          </span>
                        </div>

                        {/* Parameter Highlights Table */}
                        <div className="mt-3.5 divide-y divide-slate-100 border-t border-b border-slate-100 py-1">
                          {lab.parameters.slice(0, 3).map((param, idx) => (
                            <div key={idx} className="py-1 flex items-center justify-between text-xs">
                              <span className="text-slate-600 truncate max-w-[180px]">{param.name}</span>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-slate-900">{param.value} {param.unit !== '-' ? param.unit : ''}</span>
                                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded">Normal</span>
                              </div>
                            </div>
                          ))}
                          {lab.parameters.length > 3 && (
                            <p className="text-[10px] text-teal-600 font-bold pt-1">
                              + {lab.parameters.length - 3} more clinical parameters
                            </p>
                          )}
                        </div>

                        {lab.impression && (
                          <p className="text-[11px] text-slate-500 italic mt-2 line-clamp-2">
                            &ldquo;{lab.impression}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-3 border-t border-slate-100">
                        <span className="text-[10px] text-slate-400 truncate max-w-[160px]">
                          Signoff: {lab.verifiedBy}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setViewingLabReport(lab)}
                            className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Report</span>
                          </button>
                          <button
                            onClick={() => alert(`Downloading verified PDF report: ${lab.pdfFilename}`)}
                            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
                            title="Download PDF"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 4: PRESCRIPTIONS & MEDICATION HISTORY */}
            {/* ======================================================== */}
            {activeTab === 'prescriptions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Current &amp; Historical Doctor Prescriptions (EHR)</h3>
                    <p className="text-xs text-slate-500">Active medications, dosage frequencies, and doctor clinical advisories</p>
                  </div>
                  <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-xl border border-teal-200">
                    {DEMO_PRESCRIPTIONS.length} Active Prescriptions
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {DEMO_PRESCRIPTIONS.map((rx) => (
                    <div
                      key={rx.id}
                      className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card hover:border-teal-300 transition-all space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-100">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center flex-shrink-0 border border-indigo-200">
                            <Pill className="w-5 h-5 stroke-[2]" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-slate-900">{rx.doctorName}</h4>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                                {rx.specialty}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">{rx.hospital} • Issued: {rx.date}</p>
                            <p className="text-xs font-semibold text-slate-800 mt-1">
                              Diagnosis: <span className="text-teal-700">{rx.diagnosis}</span>
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => setViewingPrescription(rx)}
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer self-start"
                        >
                          <FileCheck2 className="w-4 h-4" />
                          <span>View Official Rx</span>
                        </button>
                      </div>

                      {/* Prescribed Medications Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                          <thead>
                            <tr className="bg-slate-50 text-slate-500 font-bold border-y border-slate-100">
                              <th className="py-2 px-3">Medicine &amp; Strength</th>
                              <th className="py-2 px-3">Dosage</th>
                              <th className="py-2 px-3">Frequency</th>
                              <th className="py-2 px-3">Duration</th>
                              <th className="py-2 px-3">Special Instructions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {rx.medications.map((med, mIdx) => (
                              <tr key={mIdx} className="hover:bg-slate-50/60">
                                <td className="py-2.5 px-3 font-bold text-slate-900">{med.name}</td>
                                <td className="py-2.5 px-3 text-slate-700">{med.dosage}</td>
                                <td className="py-2.5 px-3 font-semibold text-teal-700">{med.frequency}</td>
                                <td className="py-2.5 px-3 text-slate-600">{med.duration}</td>
                                <td className="py-2.5 px-3 text-slate-500 italic">{med.instructions}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 text-xs text-slate-600">
                        <strong>Doctor&apos;s Advice:</strong> {rx.advice}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 5: TODAY'S ENCOUNTER DESK */}
            {/* ======================================================== */}
            {activeTab === 'encounter' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form to add note */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Hospital OPD Clinical Encounter Note</h3>
                      <p className="text-xs text-slate-500">Record observations for today&apos;s visit with {activePatient.name}</p>
                    </div>
                    <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      Dr. Raman Singhania
                    </span>
                  </div>

                  <form onSubmit={handleSaveEncounterNote} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Chief Complaints &amp; History of Present Illness:
                      </label>
                      <textarea
                        rows={3}
                        value={newChiefComplaint}
                        onChange={(e) => setNewChiefComplaint(e.target.value)}
                        placeholder="e.g. Patient presents for routine follow-up. Complains of occasional evening fatigue and headaches over past 10 days. No chest pain."
                        className="w-full text-xs p-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Clinical Diagnosis / Impression:
                      </label>
                      <input
                        type="text"
                        value={newDiagnosis}
                        onChange={(e) => setNewDiagnosis(e.target.value)}
                        placeholder="e.g. Tension-type headache secondary to physical strain; controlled hypertension."
                        className="w-full text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Prescription &amp; Clinical Orders:
                      </label>
                      <input
                        type="text"
                        value={newPrescribedRx}
                        onChange={(e) => setNewPrescribedRx(e.target.value)}
                        placeholder="e.g. Continue Telmisartan 40mg. Add Tab Naproxen 250mg SOS. Advised cervical spine exercises."
                        className="w-full text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] text-slate-400">
                        Instant sync to Patient&apos;s ABHA Locker upon saving
                      </span>

                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Record &amp; Sync Note</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Quick Hospital Action Widgets */}
                <div className="space-y-4">
                  
                  {/* Cashless Hospitalization Pre-Auth */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Initiate Inpatient Cashless TPA</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Prancura Health Shield (#PRAN-100293) has pre-approved eligibility.
                    </p>
                    <button
                      onClick={() => showToast('success', 'TPA Claim Initiated', 'Instant cashless pre-authorization submitted to TPA Desk for IPD bed allocation.')}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>Submit Pre-Authorization</span>
                    </button>
                  </div>

                  {/* Order Hospital Diagnostics */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <FlaskConical className="w-4 h-4 text-teal-600" />
                      <span>Order Hospital Lab Tests</span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <button
                        onClick={() => showToast('info', 'Lab Ordered', 'STAT Blood Sugar & Serum Electrolytes order sent to Apollo Central Lab.')}
                        className="w-full p-2 rounded-xl bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-left transition-colors font-medium flex items-center justify-between"
                      >
                        <span>STAT Electrolytes &amp; Sugar</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <button
                        onClick={() => showToast('info', 'Echo Ordered', '2D Echocardiogram booking scheduled at Cardiology Lab.')}
                        className="w-full p-2 rounded-xl bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-left transition-colors font-medium flex items-center justify-between"
                      >
                        <span>2D Echocardiography</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  </div>

                  {/* Encounter Notes History */}
                  {savedNotes.length > 0 && (
                    <div className="bg-teal-50 rounded-2xl p-4 border border-teal-200 space-y-2">
                      <span className="text-xs font-bold text-teal-900 block">
                        Saved in Current Session:
                      </span>
                      {savedNotes.map((note) => (
                        <div key={note.id} className="bg-white p-3 rounded-xl border border-teal-200 text-xs">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{note.diagnosis}</span>
                            <span className="text-[10px] text-slate-400">{note.date}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1">{note.notes}</p>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* Security Audit Footer */}
            <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                ABDM Patient Consent Token: <strong>#PRAN-OTP-482910-VERIFIED</strong> (Authorized via Mobile OTP on {activePatient.phone})
              </span>
              <span>Valid Session • Recorded by Apollo OPD Registrar Desk</span>
            </div>

          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* MODAL 1: VIEW DETAILED LAB REPORT */}
      {/* ======================================================== */}
      {viewingLabReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 p-6 space-y-4 max-h-[90vh] flex flex-col animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100 flex-shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                  {viewingLabReport.category}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1">{viewingLabReport.title}</h3>
                <p className="text-xs text-slate-500">{viewingLabReport.facility} • Date: {viewingLabReport.date}</p>
              </div>
              <button onClick={() => setViewingLabReport(null)} className="text-slate-400 hover:text-slate-700 p-1">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-y border-slate-100 font-bold">
                    <th className="py-2 px-3">Test Parameter</th>
                    <th className="py-2 px-3">Observed Value</th>
                    <th className="py-2 px-3">Biological Reference</th>
                    <th className="py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {viewingLabReport.parameters.map((param, pIdx) => (
                    <tr key={pIdx}>
                      <td className="py-2.5 px-3 font-semibold text-slate-800">{param.name}</td>
                      <td className="py-2.5 px-3 font-extrabold text-slate-900">{param.value} {param.unit !== '-' ? param.unit : ''}</td>
                      <td className="py-2.5 px-3 text-slate-500">{param.range}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Normal
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {viewingLabReport.impression && (
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 mt-2">
                  <strong>Clinical Impression:</strong> {viewingLabReport.impression}
                </div>
              )}

              <div className="p-2.5 rounded-xl bg-slate-50 text-[11px] text-slate-500 flex justify-between">
                <span>Verified by: <strong>{viewingLabReport.verifiedBy}</strong></span>
                <span>Bar Code: <strong>APL-99201-EHR</strong></span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => setViewingLabReport(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading signed lab report: ${viewingLabReport.pdfFilename}`);
                  setViewingLabReport(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Signed PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: VIEW DETAILED PRESCRIPTION */}
      {/* ======================================================== */}
      {viewingPrescription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 p-6 space-y-4 max-h-[90vh] flex flex-col animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100 flex-shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Digital E-Prescription (Rx)
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1">{viewingPrescription.doctorName}</h3>
                <p className="text-xs text-slate-500">{viewingPrescription.specialty} • {viewingPrescription.hospital}</p>
                <p className="text-[11px] text-slate-400">Date Issued: {viewingPrescription.date}</p>
              </div>
              <button onClick={() => setViewingPrescription(null)} className="text-slate-400 hover:text-slate-700 p-1">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800">Clinical Diagnosis:</span>
                <p className="font-bold text-indigo-950 text-sm mt-0.5">{viewingPrescription.diagnosis}</p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Prescribed Medicines:</span>
                {viewingPrescription.medications.map((m, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 text-xs">Rx {i + 1}. {m.name}</span>
                      <span className="text-teal-700 font-bold text-xs">{m.frequency}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                      <span>Dosage: {m.dosage} • Duration: {m.duration}</span>
                      <span className="italic">{m.instructions}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
                <strong>Physician Instructions:</strong> {viewingPrescription.advice}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => setViewingPrescription(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Printing official hospital e-prescription from ${viewingPrescription.doctorName}...`);
                  setViewingPrescription(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Rx</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: VIEW FULL MEDICAL RECORD */}
      {/* ======================================================== */}
      {viewingRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 p-6 space-y-4 max-h-[90vh] flex flex-col animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100 flex-shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                  {viewingRecord.type}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1">{viewingRecord.diagnosis}</h3>
                <p className="text-xs text-slate-500">{viewingRecord.hospitalName} • Attending: {viewingRecord.doctorName}</p>
                <p className="text-[11px] text-slate-400">Date: {viewingRecord.date} • {viewingRecord.icdCode}</p>
              </div>
              <button onClick={() => setViewingRecord(null)} className="text-slate-400 hover:text-slate-700 p-1">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs text-slate-700 leading-relaxed">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <strong className="text-slate-900 block">Encounter Case Summary:</strong>
                <p>{viewingRecord.summary}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <strong className="text-slate-900 block">Clinical Interventions &amp; Treatment:</strong>
                <p>{viewingRecord.treatmentGiven}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <strong className="text-slate-900 block">Discharge &amp; Follow-up Advice:</strong>
                <p>{viewingRecord.dischargeAdvice}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => setViewingRecord(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading complete medical file for ${viewingRecord.id}...`);
                  setViewingRecord(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Export Complete Record</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
