import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ArrowLeft, 
  Video, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  FileCheck2, 
  AlertCircle, 
  Heart, 
  Activity, 
  Clock, 
  ShieldAlert,
  Lock,
  ShieldCheck,
  FlaskConical,
  AlertTriangle,
  KeyRound,
  Smartphone,
  Send,
  RefreshCw,
  FileText,
  X,
  Eye,
  Pill,
  Scissors,
  Camera,
  Check,
  Shield
} from 'lucide-react';
import { Prescription } from '../../types';

export const DoctorConsultationRoom: React.FC = () => {
  const { 
    selectedAppointmentId, 
    appointments, 
    completeAppointmentConsultation, 
    setDoctorScreen,
    showToast,
    pharmacyPartners,
    referPharmacyPrescription,
    getConsentForRecipient,
    patientConsents,
    savePatientConsent,
    revokePatientConsent,
    doctorAuth
  } = usePlatform();

  const apt = appointments.find(a => a.id === selectedAppointmentId) || appointments[0];

  const [selectedPharmaId, setSelectedPharmaId] = useState<string>('pharma-1');
  const [diagnosis, setDiagnosis] = useState(
    apt.prescription?.diagnosis || 'Sinus Tachycardia secondary to physical exertion, Benign palpitations'
  );
  const [advice, setAdvice] = useState(
    apt.prescription?.advice || 'Adequate hydration. Limit caffeine after 4 PM. 24-hour Holter monitoring advised if symptoms persist.'
  );

  const [medications, setMedications] = useState(
    apt.prescription?.medications || [
      { name: 'Metoprolol Tartrate 25mg', dosage: '25 mg', frequency: 'Once daily after breakfast', duration: '14 days', instructions: 'Monitor resting pulse' },
      { name: 'Magnesium Glycinate + CoQ10', dosage: '400 mg', frequency: 'Once daily after dinner', duration: '30 days', instructions: 'Electrolyte & cellular heart support' }
    ]
  );

  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');

  // Doctor OTP Consent Gating State
  const doctorRecipientId = doctorAuth.user?.id || (apt.doctorName?.includes('Rajesh') ? 'doc-1' : apt.doctorName?.includes('Priya') ? 'doc-2' : apt.doctorName?.includes('Ayesha') ? 'doc-3' : 'doc-1');
  const activeConsent = patientConsents.find(c => c.recipientId === doctorRecipientId);
  const isConsentActive = Boolean(activeConsent && activeConsent.status === 'active');
  const hasFullConsentInContext = Boolean(isConsentActive && activeConsent?.permittedCategories['conditions'] && activeConsent?.permittedCategories['medications']);

  const [isOtpUnlocked, setIsOtpUnlocked] = useState(hasFullConsentInContext);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [patientConsentConfirmed, setPatientConsentConfirmed] = useState(true);
  const DEMO_OTP = '4829';

  // Resend OTP countdown
  useEffect(() => {
    let interval: any = null;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  const handleOtpDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);
    setOtpError('');

    // Auto advance focus
    if (value && index < 3) {
      const nextInput = document.getElementById(`doctor-otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const prevInput = document.getElementById(`doctor-otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSendOtp = () => {
    setOtpSent(true);
    setResendTimer(60);
    setOtpError('');
    showToast('info', 'Consent OTP Dispatched', `SMS sent to patient mobile (+91 98201 99030) with code: ${DEMO_OTP}`);
  };

  const handleAutoFillOtp = () => {
    setOtpDigits(['4', '8', '2', '9']);
    setOtpError('');
  };

  const handleVerifyOtp = () => {
    const entered = otpDigits.join('');
    if (entered.length < 4) {
      setOtpError('Please enter the complete 4-digit OTP.');
      return;
    }
    if (entered !== DEMO_OTP && entered !== '1234') {
      setOtpError(`Invalid OTP. Enter the test code (${DEMO_OTP}) sent to patient.`);
      return;
    }
    if (!patientConsentConfirmed) {
      setOtpError('Please confirm patient verbal authorization.');
      return;
    }

    setIsOtpUnlocked(true);
    setShowOtpModal(false);
    setOtpError('');

    // Persist full access consent grant in PlatformContext
    savePatientConsent({
      id: activeConsent?.id || `consent-${Date.now()}`,
      patientId: 'patient-arjun-01',
      recipientId: doctorRecipientId,
      recipientName: doctorAuth.user?.name || apt.doctorName || 'Dr. Priya Sharma',
      recipientType: 'doctor',
      recipientSpecialty: doctorAuth.user?.specialty || apt.doctorSpecialty || 'Cardiology Specialist',
      grantedAt: new Date().toLocaleString(),
      expiryOption: '24_hours',
      expiresAt: 'Valid for 24h Consultation Session',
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
        basic_info: ['bi-identity', 'bi-blood', 'bi-vitals'],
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
      lastModifiedAt: new Date().toLocaleString(),
      confirmedVia: 'OTP'
    });

    showToast('success', 'EHR Records Unlocked', 'Patient OTP confirmed. Full longitudinal clinical records are now accessible.');
  };

  const handleLockRecords = () => {
    setIsOtpUnlocked(false);
    setOtpDigits(['', '', '', '']);
    setOtpSent(false);
    revokePatientConsent(doctorRecipientId);
    showToast('warning', 'EHR Records Locked', 'Session locked. Only basic clinical information is now visible.');
  };

  const handleAddMed = () => {
    if (!newMedName.trim()) return;
    setMedications(prev => [
      ...prev,
      {
        name: newMedName,
        dosage: newMedDosage || '1 tablet',
        frequency: 'Twice daily after food',
        duration: '7 days',
        instructions: 'Take with warm water'
      }
    ]);
    setNewMedName('');
    setNewMedDosage('');
  };

  const handleRemoveMed = (idx: number) => {
    setMedications(prev => prev.filter((_, i) => i !== idx));
  };

  const handleFinishConsultation = () => {
    const rx: Prescription = {
      id: 'rx-' + Math.floor(1000 + Math.random() * 9000),
      issuedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      doctorName: apt.doctorName,
      diagnosis,
      medications,
      advice
    };

    completeAppointmentConsultation(apt.id, rx);

    if (selectedPharmaId) {
      referPharmacyPrescription(selectedPharmaId, apt.patientName);
    }

    setDoctorScreen('dashboard');
  };

  return (
    <div className="space-y-4 pb-16">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setDoctorScreen('dashboard')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white px-3 py-1.5 rounded-xl border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">
            Appointment Ref: <strong className="text-slate-800">{apt.id.toUpperCase()}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Consultation Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Video stream + Patient Medical Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Simulated Patient Video Feed */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-950 aspect-[4/3] shadow-card border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=600"
              alt="Arjun Sharma"
              className="w-full h-full object-cover"
            />
            
            <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs flex items-center gap-2 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{apt.patientName} ({apt.patientAge}y, {apt.patientGender})</span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="text-[10px] text-white/80 bg-black/60 px-2 py-1 rounded-md">
                HD 1080p • Encrypted WebRTC
              </span>
              <div className="flex gap-2">
                <span className="p-1.5 rounded-lg bg-white/20 text-white backdrop-blur-sm">
                  <Mic className="w-4 h-4" />
                </span>
                <span className="p-1.5 rounded-lg bg-white/20 text-white backdrop-blur-sm">
                  <Video className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Patient EHR Panel (Basic Medical Info Always Visible + OTP Consent Gated Full Records) */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-card space-y-3.5">
            
            {/* EHR Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Patient Medical Record (EHR)
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isOtpUnlocked 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-sky-50 text-sky-700 border-sky-200'
                  }`}>
                    {isOtpUnlocked ? 'Full Records Unlocked' : 'Basic Info Mode'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">ABDM Level 4 Consent Architecture</span>
              </div>
              
              <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-lg border border-rose-200 flex items-center gap-1">
                <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                Blood: O+
              </span>
            </div>

            {/* Basic Info: Demographics & ABHA Identity (Always Visible) */}
            <div className="p-3 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{apt.patientName}</span>
                  <span className="text-slate-500 font-medium">({apt.patientAge}y, {apt.patientGender})</span>
                </div>
                <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                  ABHA: 91-8849-2011-4029 • arjun.sharma@abdm
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Emergency Proxy</span>
                <span className="text-[11px] font-semibold text-slate-700">Pooja (Spouse)</span>
              </div>
            </div>

            {/* Basic Info: Baseline Clinical Vitals (Always Visible) */}
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
                <span>Baseline Clinical Vitals</span>
                <span className="text-[10px] font-normal text-emerald-600 font-semibold">Triage Verified</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Pulse</span>
                  <p className="font-bold text-slate-900 mt-0.5">72 <span className="text-[9px] font-normal text-slate-500">bpm</span></p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">BP</span>
                  <p className="font-bold text-slate-900 mt-0.5">120/80</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">SpO2</span>
                  <p className="font-bold text-slate-900 mt-0.5">99%</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">BMI</span>
                  <p className="font-bold text-slate-900 mt-0.5">23.4</p>
                </div>
              </div>
            </div>

            {/* Basic Info: Encounter Reason & Chief Complaint (Always Visible) */}
            <div className="p-3 rounded-2xl bg-sky-50/60 border border-sky-100 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-0.5">
                Current Chief Complaint & Encounter Reason
              </span>
              <p className="text-slate-800 font-semibold text-xs leading-relaxed">
                {apt.symptoms || 'General health consultation & cardiovascular checkup'}
              </p>
              <div className="flex items-center gap-3 text-[10px] text-sky-700 mt-1.5 font-medium">
                <span>Encounter Mode: Encrypted Telehealth</span>
                <span>•</span>
                <span>Slot: {apt.timeSlot}</span>
              </div>
            </div>

            {/* EXTENDED MEDICAL RECORDS: Locked Gate vs Unlocked Content */}
            {!isOtpUnlocked ? (
              /* Privacy Locked Gate: Prompts for Patient OTP & Consent */
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50/90 via-slate-50 to-sky-50/70 border border-amber-200/90 space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-slate-900">
                        Detailed Clinical Records Protected
                      </h4>
                      <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                        OTP Consent Required
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      Under ABDM privacy standards, detailed clinical history, past lab investigations, documented allergies, and current medications are restricted. Basic vitals are visible above.
                    </p>
                  </div>
                </div>

                {/* Locked Categories Preview Chips */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white/95 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Lock className="w-2.5 h-2.5 text-amber-600" /> 2 Drug Allergies
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white/95 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Lock className="w-2.5 h-2.5 text-amber-600" /> 3 Chronic Conditions
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white/95 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Lock className="w-2.5 h-2.5 text-amber-600" /> 3 Active Medications
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white/95 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Lock className="w-2.5 h-2.5 text-amber-600" /> 5 Lab Test Reports
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white/95 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Lock className="w-2.5 h-2.5 text-amber-600" /> 3 Radiology Scans
                  </span>
                </div>

                {/* Request Access Button */}
                <button
                  id="doctor-request-ehr-otp-btn"
                  onClick={() => {
                    setShowOtpModal(true);
                    if (!otpSent) {
                      handleSendOtp();
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Request Full Medical Access via OTP & Consent</span>
                </button>
              </div>
            ) : (
              /* Extended Clinical Records Unlocked with Patient Consent */
              <div className="space-y-3 pt-0.5">
                
                {/* Active Consent Status Banner with Re-Lock Control */}
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                        <span>Full EHR Access Granted</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-mono font-bold">OTP 4829</span>
                      </div>
                      <p className="text-[10px] text-emerald-700">Patient Authorized • Active for 24h Consultation Session</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLockRecords}
                    className="text-[11px] font-bold text-slate-600 hover:text-rose-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 hover:border-rose-300 transition-colors cursor-pointer shrink-0"
                    title="Lock medical records to basic information only"
                  >
                    Re-Lock
                  </button>
                </div>

                {/* Documented Drug Allergies */}
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-rose-900">
                      <ShieldAlert className="w-4 h-4 text-rose-600" />
                      <span>Documented Drug Allergy Alerts (2)</span>
                    </div>
                    <span className="text-[10px] font-extrabold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-full border border-rose-300">
                      High Risk
                    </span>
                  </div>
                  <div className="space-y-1 pl-5 text-[11px] text-rose-800">
                    <p>• <strong>Penicillin & Beta-Lactam:</strong> Critical Anaphylaxis Risk (Severe Angioedema & Rash)</p>
                    <p>• <strong>Sulfonamide (Sulfa) Antibiotics:</strong> Moderate Urticaria & Cutaneous Rash</p>
                  </div>
                </div>

                {/* Chronic Conditions & Past Diagnoses */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Chronic Conditions & Past Diagnoses (3)
                    </span>
                    <span className="text-[9px] font-bold text-slate-600 bg-slate-200 px-1.5 py-0.2 rounded">ICD-10</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-800 font-medium">
                    <p>• <strong>Primary Essential Hypertension (I10):</strong> Managed with beta-blockers (Aug 2023)</p>
                    <p>• <strong>Dyslipidemia (E78.0):</strong> Target LDL &lt; 70 mg/dL on Atorvastatin (Sep 2024)</p>
                    <p>• <strong>Acute Viral Bronchitis (J20.9):</strong> Fully resolved (Oct 2026)</p>
                  </div>
                </div>

                {/* Current Active Daily Medications */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Current Active Daily Medications (3)
                  </span>
                  <div className="space-y-1 text-[11px] text-slate-800 font-medium">
                    <p>• <strong>Metoprolol Tartrate 25mg:</strong> 1 tab daily (morning post-breakfast)</p>
                    <p>• <strong>Atorvastatin Calcium 20mg:</strong> 1 tab nightly (bedtime)</p>
                    <p>• <strong>Zinc Sulphate + Vitamin C 500mg:</strong> 1 cap daily with water</p>
                  </div>
                </div>

                {/* Diagnostic Laboratory Investigations */}
                <div className="p-3 rounded-2xl bg-teal-50/60 border border-teal-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-900">
                      Diagnostic Laboratory Investigations (5)
                    </span>
                    <span className="text-[9px] font-bold text-teal-800 bg-teal-100 px-1.5 py-0.2 rounded">NABL Verified</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-800">
                    <div className="flex items-center justify-between py-0.5 border-b border-teal-100/60">
                      <span>• Lipid Panel (10 Oct 2026): Total Chol 198, LDL 112, HDL 48</span>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">Normal</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5 border-b border-teal-100/60">
                      <span>• CBC with Platelets (15 Sep 2026): Hb 14.8 g/dL, Platelets 260k</span>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">Normal</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5 border-b border-teal-100/60">
                      <span>• HbA1c (28 Aug 2026): 5.6% (Non-Diabetic Range)</span>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">Optimal</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                      <span>• Liver Function (LFT) & Kidney (Creatinine 0.95 mg/dL)</span>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">Normal</span>
                    </div>
                  </div>
                </div>

                {/* Radiology & Imaging Scans */}
                <div className="p-3 rounded-2xl bg-violet-50/60 border border-violet-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-violet-900">
                      Radiology & Diagnostic Imaging Scans (3)
                    </span>
                    <span className="text-[9px] font-bold text-violet-800 bg-violet-100 px-1.5 py-0.2 rounded">DICOM Scans</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-800">
                    <p>• <strong>12-Lead Resting ECG (04 Oct 2026):</strong> Normal Sinus Rhythm at 72 bpm, QTc 418 ms</p>
                    <p>• <strong>3T Brain MRI (18 Aug 2026):</strong> Normal ventricular system, no focal lesions</p>
                    <p>• <strong>Digital Chest X-Ray PA View (22 Sep 2026):</strong> Both lung fields clear, normal cardiac size</p>
                  </div>
                </div>

                {/* Past Operative Surgeries */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Past Surgical History (2)
                  </span>
                  <p className="text-[11px] text-slate-700">
                    • <strong>Laparoscopic Appendectomy:</strong> 14 Oct 2021 (Apollo Multispecialty, Dr. K. Ramanathan)
                  </p>
                  <p className="text-[11px] text-slate-700">
                    • <strong>Left Knee Meniscectomy:</strong> 22 Feb 2019 (Max Hospital, Dr. S. Sen)
                  </p>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Right Column: Clinical Diagnosis & e-Prescription Builder (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Clinical Consultation Notes & e-Rx</h3>
                <p className="text-xs text-slate-500">Prancura Integrated Prescription & Pharmacy Dispatch</p>
              </div>
              <span className="text-[11px] font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                Digital Signature Attached
              </span>
            </div>

            {/* Diagnosis */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Primary Diagnosis & ICD-11 Mapping
              </label>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Medications List */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Prescribed Medications ({medications.length})
                </label>
              </div>

              <div className="space-y-2">
                {medications.map((med, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{med.name}</span>
                        <span className="text-sky-700 font-semibold text-[11px]">{med.dosage}</span>
                      </div>
                      <div className="flex gap-3 text-[10px] text-slate-500 mt-1">
                        <span>Freq: {med.frequency}</span>
                        <span>•</span>
                        <span>Duration: {med.duration}</span>
                        <span>•</span>
                        <span>{med.instructions}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveMed(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add medication inline row */}
              <div className="mt-3 p-3 rounded-2xl bg-sky-50/50 border border-sky-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Medicine name (e.g. Atorvastatin 20mg)"
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  className="flex-1 p-2 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g. 1 tab)"
                  value={newMedDosage}
                  onChange={(e) => setNewMedDosage(e.target.value)}
                  className="w-28 p-2 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <button
                  onClick={handleAddMed}
                  className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Advice & Lifestyle Precautions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Doctor's Clinical Advice & Lifestyle Guidelines
              </label>
              <textarea
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Pharmacy Referral & Doctor Incentive Points Routing */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 border border-sky-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span>💊 Refer & Route Prescription to Partner Pharmacy</span>
                </span>
                <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
                  Earn +150 Doctor Points
                </span>
              </div>
              <p className="text-[11px] text-slate-600">
                Prescription will be automatically routed to the selected accredited pharmacy for instant doorstep delivery.
              </p>
              <select
                value={selectedPharmaId}
                onChange={(e) => setSelectedPharmaId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-medium text-xs focus:ring-2 focus:ring-sky-500"
              >
                {pharmacyPartners.map((ph) => (
                  <option key={ph.id} value={ph.id}>
                    {ph.name} ({ph.deliveryTimeMins}m delivery, {ph.distanceKm}km away) — +{ph.pointsPerReferral} pts
                  </option>
                ))}
              </select>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setDoctorScreen('dashboard')}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                Save Draft
              </button>

              <button
                onClick={handleFinishConsultation}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Finish Consultation & Sign e-Prescription</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Patient Consent & OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Patient EHR Consent & OTP Verification
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    ABDM Health Data Privacy & Confidentiality Protocol
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowOtpModal(false);
                  setOtpError('');
                }}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Patient Context Card */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{apt.patientName}</span>
                <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                  ABHA: 91-8849-2011-4029
                </span>
              </div>
              <div className="text-[11px] text-slate-600 flex justify-between">
                <span>Registered Mobile: <strong>+91 98201 99030</strong></span>
                <span>Access: <strong>24h Encounter Session</strong></span>
              </div>
              <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-200/70">
                Scope: Full Clinical EHR (Diagnoses, Active Medications, Drug Allergies, Labs & Scans)
              </div>
            </div>

            {/* OTP Status & Interactive Section */}
            {!otpSent ? (
              <div className="space-y-3 py-1">
                <p className="text-xs text-slate-600 leading-relaxed">
                  To view complete longitudinal medical records, request authorization from the patient. A one-time verification password (OTP) will be dispatched to their registered mobile.
                </p>
                <button
                  id="doctor-send-otp-modal-btn"
                  onClick={handleSendOtp}
                  className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Consent OTP to Patient Mobile (+91 98201 99030)</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3.5 py-1">
                
                {/* Simulated SMS Alert */}
                <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold flex items-center gap-1.5 text-emerald-900">
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>SMS Sent to Patient (+91 98201 99030)</span>
                    </span>
                    <button
                      onClick={handleAutoFillOtp}
                      className="text-[10px] font-bold text-sky-700 bg-white hover:bg-sky-50 px-2 py-0.5 rounded-lg border border-sky-300 transition-colors cursor-pointer"
                    >
                      ⚡ Auto-Fill Code ({DEMO_OTP})
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-emerald-800 bg-white/80 p-2 rounded-xl border border-emerald-100">
                    "Your Prancura EHR access consent OTP for {doctorAuth.user?.name || 'Dr. Priya Sharma'} is <strong className="text-emerald-900">{DEMO_OTP}</strong>. Valid for 10 minutes."
                  </p>
                </div>

                {/* 4-Digit Input Boxes */}
                <div>
                  <label className="block text-center text-xs font-bold text-slate-700 mb-2">
                    Enter Patient Consent OTP
                  </label>
                  <div className="flex justify-center gap-3">
                    {[0, 1, 2, 3].map((idx) => (
                      <input
                        key={idx}
                        id={`doctor-otp-input-${idx}`}
                        type="text"
                        maxLength={1}
                        value={otpDigits[idx]}
                        onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-12 h-14 text-center text-xl font-bold text-slate-900 rounded-2xl bg-slate-50 border border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 outline-none transition-all"
                      />
                    ))}
                  </div>
                </div>

                {/* Resend Timer */}
                <div className="text-center text-xs text-slate-500">
                  {resendTimer > 0 ? (
                    <span>Resend OTP in <strong className="text-slate-700 font-mono">{resendTimer}s</strong></span>
                  ) : (
                    <button
                      onClick={handleSendOtp}
                      className="text-sky-600 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Resend Consent OTP
                    </button>
                  )}
                </div>

                {/* Verbal Consent Checkbox */}
                <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={patientConsentConfirmed}
                    onChange={(e) => setPatientConsentConfirmed(e.target.checked)}
                    className="mt-0.5 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                  />
                  <span className="text-[11px] text-slate-700 leading-snug">
                    Patient confirms verbal consent to grant temporary access to full electronic health records for this consultation.
                  </span>
                </label>

                {/* Error Banner */}
                {otpError && (
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{otpError}</span>
                  </div>
                )}

                {/* Verification CTA */}
                <button
                  id="doctor-verify-otp-btn"
                  onClick={handleVerifyOtp}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify OTP & Unlock Full Medical Records</span>
                </button>

              </div>
            )}

            {/* Modal Footer Note */}
            <div className="text-center pt-2 border-t border-slate-100">
              <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" /> Encrypted & Audited per National Digital Health Mission standards
              </span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

