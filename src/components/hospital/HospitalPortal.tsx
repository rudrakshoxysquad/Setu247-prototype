import React, { useState, useEffect } from 'react';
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
  Hospital,
  SlidersHorizontal,
  Layers,
  History,
  ShieldAlert,
  ArrowRight,
  User,
  Users,
  Check,
  X,
  FileDown,
  Info,
  CalendarDays,
  ExternalLink,
  ChevronDown,
  LifeBuoy,
  Receipt,
  IndianRupee,
  TrendingUp
} from 'lucide-react';
import { UserSupportCenter } from '../support/UserSupportCenter';
import { PreLoginHelpSupport } from '../common/PreLoginHelpSupport';
import { INITIAL_PATIENT_USERS } from '../../mock/mockData';
import {
  HospitalProfile,
  HospitalLabReport,
  HospitalPrescription,
  HospitalMedicalRecord,
  HospitalImagingDocument,
  HospitalTimelineItem,
  HospitalAuditLog,
  DEFAULT_HOSPITAL_PROFILE,
  HOSPITAL_DEMO_LAB_REPORTS,
  HOSPITAL_DEMO_PRESCRIPTIONS,
  HOSPITAL_DEMO_RECORDS,
  HOSPITAL_DEMO_IMAGING,
  HOSPITAL_DEMO_TIMELINE,
  HOSPITAL_DEMO_AUDIT_LOGS,
  HospitalInvoice,
  HOSPITAL_DEMO_INVOICES
} from '../../mock/hospitalMockData';
import { HospitalRevenueManager } from './HospitalRevenueManager';

type HospitalSidebarTab = 
  | 'dashboard'
  | 'revenue'
  | 'verify-otp'
  | 'patient-ehr'
  | 'recent-patients'
  | 'lab-directory'
  | 'prescriptions-dir'
  | 'timeline'
  | 'add-record'
  | 'audit-log'
  | 'profile-certs'
  | 'support';

type EhrDossierSubTab = 
  | 'profile'
  | 'history'
  | 'labs'
  | 'prescriptions'
  | 'diagnoses'
  | 'imaging'
  | 'timeline';

export const HospitalPortal: React.FC = () => {
  const { showToast, patientConsents } = usePlatform();

  // Active Patient Consent for Apollo Multispecialty Hospital (HOSP-DEL-101)
  const hospitalConsent = patientConsents.find(c => c.recipientId === 'hosp-del-101');
  const isConsentActive = hospitalConsent && hospitalConsent.status === 'active';
  const isCatPermitted = (catId: string) => isConsentActive && (hospitalConsent.permittedCategories[catId] ?? false);
  const isItemPermitted = (catId: string, itemId: string) => {
    if (!isCatPermitted(catId)) return false;
    const items = hospitalConsent?.permittedItems[catId] || [];
    return items.includes(itemId);
  };

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [hospitalIdInput, setHospitalIdInput] = useState('HOSP-DEL-101');
  const [staffIdInput, setStaffIdInput] = useState('DOC-RAMAN-402');
  const [passwordInput, setPasswordInput] = useState('demo123');
  const [selectedHospitalName, setSelectedHospitalName] = useState('Apollo Multispecialty Hospital, New Delhi');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  // Active Profile
  const [hospitalProfile, setHospitalProfile] = useState<HospitalProfile>(DEFAULT_HOSPITAL_PROFILE);

  // Active Navigation
  const [activeNavTab, setActiveNavTab] = useState<HospitalSidebarTab>('dashboard');
  const [ehrSubTab, setEhrSubTab] = useState<EhrDossierSubTab>('profile');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Patient Verification & OTP State
  const defaultPatient = INITIAL_PATIENT_USERS[0]; // Arjun Sharma
  const [activePatient, setActivePatient] = useState(defaultPatient);
  const [patientSearchInput, setPatientSearchInput] = useState('91-8849-2011-4029'); // Pre-fill Arjun's ABHA
  const [searchedPatientPreview, setSearchedPatientPreview] = useState<typeof defaultPatient | null>(defaultPatient);
  const [treatmentPurpose, setTreatmentPurpose] = useState('Emergency & Acute Clinical Care');
  const [consentScope, setConsentScope] = useState('Comprehensive Health History (Consults, Labs, Rx, Imaging)');
  // Helper to resolve user-friendly labels for health history consent scope
  const getConsentScopeLabel = (scope: string) => {
    if (scope === 'Comprehensive Health History (Consults, Labs, Rx, Imaging)') return 'My Health Records';
    if (scope === 'Diagnostic & Pathology Reports Only') return 'My Test Reports';
    if (scope === 'Active Prescriptions & Allergy Safety Scope') return 'My Medicines';
    return scope;
  };

  
  const [otpSent, setOtpSent] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(true); // default unlocked for smooth demo, can be locked anytime
  const [showSmsBanner, setShowSmsBanner] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(300); // 5:00 minutes
  const [resendCount, setResendCount] = useState(0);
  const [remainingAttempts, setRemainingAttempts] = useState(3);

  // Clinical Records State (can be extended dynamically)
  const [labReports, setLabReports] = useState<HospitalLabReport[]>(HOSPITAL_DEMO_LAB_REPORTS);
  const [prescriptions, setPrescriptions] = useState<HospitalPrescription[]>(HOSPITAL_DEMO_PRESCRIPTIONS);
  const [medicalRecords, setMedicalRecords] = useState<HospitalMedicalRecord[]>(HOSPITAL_DEMO_RECORDS);
  const [imagingDocs, setImagingDocs] = useState<HospitalImagingDocument[]>(HOSPITAL_DEMO_IMAGING);
  const [timelineItems, setTimelineItems] = useState<HospitalTimelineItem[]>(HOSPITAL_DEMO_TIMELINE);
  const [auditLogs, setAuditLogs] = useState<HospitalAuditLog[]>(HOSPITAL_DEMO_AUDIT_LOGS);
  const [hospitalInvoices, setHospitalInvoices] = useState<HospitalInvoice[]>(HOSPITAL_DEMO_INVOICES);

  const handleAddHospitalInvoice = (newInv: HospitalInvoice) => {
    setHospitalInvoices(prev => [newInv, ...prev]);
    setAuditLogs(prev => [
      {
        id: `aud-${Date.now()}`,
        timestamp: 'Just now',
        staffName: hospitalProfile.staffName,
        staffId: hospitalProfile.staffId,
        hospital: hospitalProfile.name,
        action: 'Clinical Note Recorded',
        patientId: newInv.patientAbhaId || newInv.patientId,
        patientName: newInv.patientName,
        purpose: `Hospital Tax Invoice ${newInv.invoiceNumber} Generated (₹${newInv.totalAmount.toLocaleString('en-IN')})`,
        ipAddress: '10.14.88.21 (Internal Hospital Billing HIS)'
      },
      ...prev
    ]);
  };

  const handleUpdateHospitalInvoiceStatus = (
    invoiceId: string,
    status: HospitalInvoice['paymentStatus'],
    amountPaid?: number,
    notes?: string
  ) => {
    setHospitalInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        const updatedPaid = amountPaid !== undefined ? amountPaid : inv.amountPaid;
        const updatedBalance = Math.max(0, inv.totalAmount - updatedPaid);
        return {
          ...inv,
          paymentStatus: status,
          amountPaid: updatedPaid,
          balanceDue: updatedBalance,
          notes: notes || inv.notes
        };
      }
      return inv;
    }));
  };

  // Modal Viewers
  const [viewingLabReport, setViewingLabReport] = useState<HospitalLabReport | null>(null);
  const [viewingPrescription, setViewingPrescription] = useState<HospitalPrescription | null>(null);
  const [viewingImagingDoc, setViewingImagingDoc] = useState<HospitalImagingDocument | null>(null);
  const [viewingRecordDetail, setViewingRecordDetail] = useState<HospitalMedicalRecord | null>(null);

  // Timeline Filter State
  const [timelineFilterType, setTimelineFilterType] = useState('All');
  const [timelineFilterFacility, setTimelineFilterFacility] = useState('All');

  // Form State: Add New Record
  const [recordFormType, setRecordFormType] = useState<'diagnosis' | 'lab' | 'prescription' | 'note' | 'discharge'>('diagnosis');
  const [newDiagName, setNewDiagName] = useState('');
  const [newDiagIcd, setNewDiagIcd] = useState('');
  const [newDiagNotes, setNewDiagNotes] = useState('');
  const [newDiagSeverity, setNewDiagSeverity] = useState('Moderate');

  const [newLabCategory, setNewLabCategory] = useState<HospitalLabReport['category']>('Hematology');
  const [newLabTitle, setNewLabTitle] = useState('');
  const [newLabParamName, setNewLabParamName] = useState('');
  const [newLabParamValue, setNewLabParamValue] = useState('');
  const [newLabParamUnit, setNewLabParamUnit] = useState('');
  const [newLabParamRange, setNewLabParamRange] = useState('');
  const [newLabImpression, setNewLabImpression] = useState('');

  const [newRxDiagnosis, setNewRxDiagnosis] = useState('');
  const [newRxMedName, setNewRxMedName] = useState('');
  const [newRxDosage, setNewRxDosage] = useState('');
  const [newRxFrequency, setNewRxFrequency] = useState('Once daily');
  const [newRxDuration, setNewRxDuration] = useState('30 Days');
  const [newRxAdvice, setNewRxAdvice] = useState('');

  const [newNoteChiefComplaint, setNewNoteChiefComplaint] = useState('');
  const [newNoteClinicalSummary, setNewNoteClinicalSummary] = useState('');

  const [newDischargeDiag, setNewDischargeDiag] = useState('');
  const [newDischargeCourse, setNewDischargeCourse] = useState('');
  const [newDischargeAdvice, setNewDischargeAdvice] = useState('');

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewingLabReport(null);
        setViewingPrescription(null);
        setViewingImagingDoc(null);
        setViewingRecordDetail(null);
        setShowForgotPasswordModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // OTP Countdown Timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (otpSent && otpCountdown > 0) {
      interval = setInterval(() => {
        setOtpCountdown(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, otpCountdown]);

  // Format Timer mm:ss
  const formatCountdown = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  // Helper: Masking
  const maskName = (name: string) => {
    const parts = name.split(' ');
    return parts.map(p => p.length > 2 ? `${p[0]}${'*'.repeat(p.length - 2)}${p[p.length - 1]}` : p).join(' ');
  };

  const maskPhone = (phone: string) => {
    const clean = phone.replace(/\s+/g, '');
    if (clean.length < 8) return phone;
    return `${clean.slice(0, 5)} **** ${clean.slice(-3)}`;
  };

  const maskAbha = (abha?: string) => {
    if (!abha) return '91-****-****-****';
    const parts = abha.split('-');
    if (parts.length === 4) {
      return `${parts[0]}-${parts[1].slice(0, 2)}**-****-${parts[3]}`;
    }
    return abha;
  };

  // 1. Handle Login
  const handleHospitalLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!hospitalIdInput || !staffIdInput || !passwordInput) {
      showToast('error', 'Login Required', 'Please enter Hospital ID, Staff ID, and Password.');
      return;
    }
    setIsAuthenticated(true);
    showToast('success', 'Hospital Session Authenticated', `Logged in as ${hospitalProfile.staffName} (${hospitalProfile.hospitalId}).`);
  };

  const handle1ClickDemoLogin = () => {
    setHospitalIdInput('HOSP-DEL-101');
    setStaffIdInput('DOC-RAMAN-402');
    setPasswordInput('demo123');
    setIsAuthenticated(true);
    showToast('success', '1-Click Hospital Staff Login', `Welcome, ${hospitalProfile.staffName}. Apollo Multispecialty EHR active.`);
  };

  // 2. Handle Search Patient
  const handleSearchPatient = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!patientSearchInput.trim()) {
      showToast('warning', 'Input Required', 'Please enter a Patient ID, ABHA Number, or Mobile.');
      return;
    }

    const query = patientSearchInput.trim().toLowerCase();
    const matched = INITIAL_PATIENT_USERS.find(p => 
      p.id.toLowerCase() === query || 
      p.phone.replace(/[\s-]/g, '').includes(query.replace(/[\s-]/g, '')) ||
      (p.abhaId && p.abhaId.toLowerCase().includes(query)) ||
      p.name.toLowerCase().includes(query)
    ) || defaultPatient;

    setSearchedPatientPreview(matched);
    setActivePatient(matched);
    setOtpSent(false);
    setEnteredOtp('');
    setRemainingAttempts(3);
    showToast('info', 'Patient Identified', `Match found: ${maskName(matched.name)}. Verification required.`);
  };

  // 3. Handle Send OTP
  const handleSendOtp = () => {
    if (!searchedPatientPreview) return;
    if (resendCount >= 3) {
      showToast('error', 'Resend Limit Exceeded', 'Maximum OTP resend attempts reached for this session. Rate limited.');
      return;
    }

    const generatedOtp = '482910';
    setSimulatedOtp(generatedOtp);
    setOtpSent(true);
    setShowSmsBanner(true);
    setOtpCountdown(300); // 5 mins
    setResendCount(prev => prev + 1);
    setEnteredOtp('');

    // Append to audit log
    const now = new Date().toLocaleString('en-GB');
    const newLog: HospitalAuditLog = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      staffName: hospitalProfile.staffName,
      staffId: hospitalProfile.staffId,
      hospital: hospitalProfile.name,
      action: 'OTP Requested',
      patientId: searchedPatientPreview.abhaId || searchedPatientPreview.id,
      patientName: searchedPatientPreview.name,
      purpose: treatmentPurpose,
      ipAddress: '10.14.88.21 (Internal Hospital VLAN)'
    };
    setAuditLogs([newLog, ...auditLogs]);

    showToast('info', 'Consent OTP Dispatched', `SMS sent to patient's registered mobile ${maskPhone(searchedPatientPreview.phone)}.`);
  };

  // 4. Handle Verify OTP
  const handleVerifyOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!enteredOtp || enteredOtp.trim().length < 6) {
      showToast('warning', 'Invalid OTP', 'Please enter the 6-digit verification code.');
      return;
    }

    if (otpCountdown <= 0) {
      showToast('error', 'OTP Expired', 'The OTP has expired. Please request a new one.');
      return;
    }

    if (enteredOtp.trim() !== simulatedOtp && enteredOtp.trim() !== '482910') {
      const nextRemaining = remainingAttempts - 1;
      setRemainingAttempts(nextRemaining);
      if (nextRemaining <= 0) {
        showToast('error', 'Access Blocked', 'Too many invalid attempts. Account temporarily locked for this patient.');
        setOtpSent(false);
      } else {
        showToast('error', 'Incorrect OTP', `Invalid OTP entered. ${nextRemaining} attempt(s) remaining.`);
      }
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsUnlocked(true);
      setShowSmsBanner(false);
      setActiveNavTab('patient-ehr');
      setEhrSubTab('profile');

      // Append Audit Log
      const now = new Date().toLocaleString('en-GB');
      const newLog: HospitalAuditLog = {
        id: `aud-${Date.now()}`,
        timestamp: now,
        staffName: hospitalProfile.staffName,
        staffId: hospitalProfile.staffId,
        hospital: hospitalProfile.name,
        action: 'OTP Verified',
        patientId: activePatient.abhaId || activePatient.id,
        patientName: activePatient.name,
        purpose: treatmentPurpose,
        ipAddress: '10.14.88.21 (Internal Hospital VLAN)'
      };
      setAuditLogs([newLog, ...auditLogs]);

      showToast('success', 'Identity Verified: Health Record Unlocked', `Full authorized records for ${activePatient.name} unlocked under purpose: ${treatmentPurpose}.`);
    }, 600);
  };

  // Quick Auto-Fill OTP
  const handleAutoFillOtp = () => {
    setEnteredOtp(simulatedOtp || '482910');
  };

  // Lock / Revoke Access
  const handleLockSession = () => {
    setIsUnlocked(false);
    setOtpSent(false);
    setEnteredOtp('');
    setShowSmsBanner(false);
    setActiveNavTab('verify-otp');

    const now = new Date().toLocaleString('en-GB');
    const newLog: HospitalAuditLog = {
      id: `aud-${Date.now()}`,
      timestamp: now,
      staffName: hospitalProfile.staffName,
      staffId: hospitalProfile.staffId,
      hospital: hospitalProfile.name,
      action: 'Session Terminated',
      patientId: activePatient.abhaId || activePatient.id,
      patientName: activePatient.name,
      purpose: 'Session Lock / Revoked Access',
      ipAddress: '10.14.88.21 (Internal Hospital VLAN)'
    };
    setAuditLogs([newLog, ...auditLogs]);

    showToast('info', 'Session Locked', 'Patient EHR locked in compliance with ABDM data protection standards.');
  };

  // Handle Add New Record
  const handleAddNewRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    if (recordFormType === 'diagnosis') {
      if (!newDiagName.trim()) {
        showToast('warning', 'Input Required', 'Please enter a diagnosis title.');
        return;
      }
      const newRec: HospitalMedicalRecord = {
        id: `rec-${Date.now()}`,
        type: 'OPD Consultation',
        hospitalName: hospitalProfile.name,
        doctorName: hospitalProfile.staffName,
        specialty: hospitalProfile.roleTitle.split('(')[0].trim(),
        date: now,
        diagnosis: newDiagName,
        icdCode: newDiagIcd || 'ICD-10: R69 (Unspecified)',
        summary: newDiagNotes || 'Clinical evaluation and prescription advised.',
        treatmentGiven: 'Outpatient pharmacotherapy and surveillance.',
        dischargeAdvice: 'Follow-up in 2 weeks or if symptoms escalate.'
      };

      const newTimeline: HospitalTimelineItem = {
        id: `tl-${Date.now()}`,
        date: now,
        type: 'Diagnosis',
        title: newDiagName,
        facility: hospitalProfile.name,
        provider: hospitalProfile.staffName,
        summary: newDiagNotes || 'Documented by attending physician in hospital EHR.',
        badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
      };

      setMedicalRecords([newRec, ...medicalRecords]);
      setTimelineItems([newTimeline, ...timelineItems]);
      setNewDiagName('');
      setNewDiagIcd('');
      setNewDiagNotes('');
      showToast('success', 'Diagnosis Added', `Recorded "${newDiagName}" to patient's medical history.`);
      setActiveNavTab('patient-ehr');
      setEhrSubTab('diagnoses');
    } 
    else if (recordFormType === 'lab') {
      if (!newLabTitle.trim() || !newLabParamName.trim()) {
        showToast('warning', 'Input Required', 'Please provide report title and at least one parameter.');
        return;
      }
      const newRep: HospitalLabReport = {
        id: `lab-${Date.now()}`,
        title: newLabTitle,
        category: newLabCategory,
        facility: `${hospitalProfile.name} Diagnostic Bay`,
        date: now,
        verifiedBy: `${hospitalProfile.staffName}, Pathologist On-Duty`,
        pdfFilename: `${newLabTitle.replace(/\s+/g, '_')}_${now}.pdf`,
        impression: newLabImpression || 'Parameters documented via Hospital EHR Laboratory Gateway.',
        isAbnormal: false,
        parameters: [
          {
            name: newLabParamName,
            value: newLabParamValue || 'Normal',
            unit: newLabParamUnit || '-',
            range: newLabParamRange || 'Reference standard',
            status: 'normal'
          }
        ]
      };

      const newTimeline: HospitalTimelineItem = {
        id: `tl-${Date.now()}`,
        date: now,
        type: 'Laboratory',
        title: newLabTitle,
        facility: hospitalProfile.name,
        provider: hospitalProfile.staffName,
        summary: `Lab parameters verified: ${newLabParamName} = ${newLabParamValue} ${newLabParamUnit}.`,
        badgeColor: 'bg-sky-50 text-sky-700 border-sky-200'
      };

      setLabReports([newRep, ...labReports]);
      setTimelineItems([newTimeline, ...timelineItems]);
      setNewLabTitle('');
      setNewLabParamName('');
      setNewLabParamValue('');
      showToast('success', 'Lab Report Recorded', `Added lab report "${newLabTitle}".`);
      setActiveNavTab('patient-ehr');
      setEhrSubTab('labs');
    }
    else if (recordFormType === 'prescription') {
      if (!newRxMedName.trim()) {
        showToast('warning', 'Input Required', 'Please enter medicine name.');
        return;
      }
      const newPresc: HospitalPrescription = {
        id: `rx-${Date.now()}`,
        doctorName: hospitalProfile.staffName,
        specialty: hospitalProfile.roleTitle.split('(')[0].trim(),
        hospital: hospitalProfile.name,
        date: now,
        diagnosis: newRxDiagnosis || 'Clinical Maintenance',
        status: 'Active',
        medications: [
          {
            name: newRxMedName,
            dosage: newRxDosage || '1 Tab',
            frequency: newRxFrequency,
            route: 'Oral',
            duration: newRxDuration,
            instructions: newRxAdvice || 'Take as advised with meals.'
          }
        ],
        advice: newRxAdvice || 'Continue medication regularly. Contact OPD for review.'
      };

      const newTimeline: HospitalTimelineItem = {
        id: `tl-${Date.now()}`,
        date: now,
        type: 'Prescription',
        title: `Rx: ${newRxMedName}`,
        facility: hospitalProfile.name,
        provider: hospitalProfile.staffName,
        summary: `Prescribed ${newRxMedName} (${newRxDosage}) for ${newRxDuration}.`,
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
      };

      setPrescriptions([newPresc, ...prescriptions]);
      setTimelineItems([newTimeline, ...timelineItems]);
      setNewRxMedName('');
      setNewRxDosage('');
      setNewRxAdvice('');
      showToast('success', 'Prescription Issued', `Active prescription added for ${newRxMedName}.`);
      setActiveNavTab('patient-ehr');
      setEhrSubTab('prescriptions');
    }
    else if (recordFormType === 'note') {
      if (!newNoteChiefComplaint.trim()) {
        showToast('warning', 'Input Required', 'Please enter chief complaint.');
        return;
      }
      const newRec: HospitalMedicalRecord = {
        id: `rec-${Date.now()}`,
        type: 'OPD Consultation',
        hospitalName: hospitalProfile.name,
        doctorName: hospitalProfile.staffName,
        specialty: 'Internal Medicine',
        date: now,
        diagnosis: newNoteChiefComplaint,
        icdCode: 'ICD-10: Z00.0 (General Medical Examination)',
        summary: newNoteClinicalSummary || 'Patient examined, vitals reviewed.',
        treatmentGiven: 'Symptomatic therapy, counseling provided.',
        dischargeAdvice: 'Advised lifestyle modification and regular monitoring.'
      };

      setMedicalRecords([newRec, ...medicalRecords]);
      setNewNoteChiefComplaint('');
      setNewNoteClinicalSummary('');
      showToast('success', 'Consultation Note Added', 'Saved clinical note to EHR dossier.');
      setActiveNavTab('patient-ehr');
      setEhrSubTab('history');
    }
    else if (recordFormType === 'discharge') {
      if (!newDischargeDiag.trim()) {
        showToast('warning', 'Input Required', 'Please enter discharge diagnosis.');
        return;
      }
      const newRec: HospitalMedicalRecord = {
        id: `rec-${Date.now()}`,
        type: 'Inpatient Admission',
        hospitalName: hospitalProfile.name,
        doctorName: hospitalProfile.staffName,
        specialty: 'Internal Medicine / Inpatient Ward',
        date: now,
        diagnosis: newDischargeDiag,
        icdCode: 'ICD-10: Z54.0 (Convalescence following surgery/treatment)',
        summary: newDischargeCourse || 'Patient discharged in stable hemodynamic state.',
        treatmentGiven: 'Inpatient stabilization, IV therapy, post-op monitoring.',
        dischargeAdvice: newDischargeAdvice || 'Oral medications as prescribed. Review in OPD.'
      };

      setMedicalRecords([newRec, ...medicalRecords]);
      setNewDischargeDiag('');
      setNewDischargeCourse('');
      setNewDischargeAdvice('');
      showToast('success', 'Discharge Summary Recorded', 'Archived inpatient admission and generated discharge summary.');
      setActiveNavTab('patient-ehr');
      setEhrSubTab('history');
    }
  };

  // Filtered Timeline
  const filteredTimeline = timelineItems.filter(item => {
    if (timelineFilterType !== 'All' && item.type !== timelineFilterType) return false;
    if (timelineFilterFacility !== 'All' && !item.facility.toLowerCase().includes(timelineFilterFacility.toLowerCase())) return false;
    return true;
  });

  // ==========================================
  // VIEW: HOSPITAL LOGIN PAGE (IF LOGGED OUT)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-slate-100 text-slate-900 flex flex-col items-center justify-center p-4 py-10 animate-in fade-in">
        <div className="w-full max-w-md bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200 shadow-sm mb-1">
              <Building2 className="w-8 h-8 stroke-[2.2]" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-sky-50 text-sky-700 border border-sky-200 uppercase">
                ABDM &amp; NABH Certified Gateway
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Hospital EHR Terminal</h1>
            <p className="text-xs text-slate-500">
              Hospital Digital Health Record Management &amp; Patient Consent Verification System
            </p>
          </div>

          <form onSubmit={handleHospitalLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Hospital ID / Registration ID
              </label>
              <input
                type="text"
                value={hospitalIdInput}
                onChange={(e) => setHospitalIdInput(e.target.value)}
                placeholder="e.g. HOSP-DEL-101"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Authorized Staff ID / Username
              </label>
              <input
                type="text"
                value={staffIdInput}
                onChange={(e) => setStaffIdInput(e.target.value)}
                placeholder="e.g. DOC-RAMAN-402"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Hospital Facility
              </label>
              <select
                value={selectedHospitalName}
                onChange={(e) => setSelectedHospitalName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Apollo Multispecialty Hospital, New Delhi">Apollo Multispecialty Hospital, New Delhi</option>
                <option value="Fortis Memorial Research Institute, Gurugram">Fortis Memorial Research Institute, Gurugram</option>
                <option value="Max Super Speciality Hospital, Saket">Max Super Speciality Hospital, Saket</option>
                <option value="AIIMS Apex Trauma Centre, New Delhi">AIIMS Apex Trauma Centre, New Delhi</option>
              </select>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 cursor-pointer flex items-center justify-center gap-2 transition-all"
              >
                <Lock className="w-4 h-4" />
                <span>Secure Staff Login</span>
              </button>

              <button
                type="button"
                onClick={handle1ClickDemoLogin}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 font-bold text-xs cursor-pointer border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>1-Click Hospital Staff Demo Login</span>
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button
              onClick={() => setShowForgotPasswordModal(true)}
              className="text-sky-600 hover:underline cursor-pointer"
            >
              Forgot Password Option?
            </button>
            <span className="font-mono text-[11px] text-slate-400">Apollo EHR Gateway</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-sky-700">Demo Credentials:</p>
            <p>Hospital ID: <code className="text-slate-900 font-mono font-semibold">HOSP-DEL-101</code> &bull; Staff ID: <code className="text-slate-900 font-mono font-semibold">DOC-RAMAN-402</code></p>
            <p>Password: <code className="text-slate-900 font-mono font-semibold">demo123</code></p>
          </div>

          {/* Pre-Login Need Help & Support Section */}
          <PreLoginHelpSupport
            portalRole="hospital"
            portalName="Hospital EHR Network"
          />
        </div>

        {/* Forgot Password Modal */}
        {showForgotPasswordModal && (
          <div 
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setShowForgotPasswordModal(false)}
          >
            <div 
              className="bg-white border border-slate-200 rounded-3xl p-6 max-w-sm w-full space-y-4 text-slate-900 shadow-2xl animate-in zoom-in-95"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-600">
                  <KeyRound className="w-5 h-5" />
                  <h3 className="font-bold text-sm text-slate-900">Staff Password Reset</h3>
                </div>
                <button onClick={() => setShowForgotPasswordModal(false)} className="text-slate-400 hover:text-slate-600">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Hospital staff authentication requires supervisor authorization. For prototype demonstration, use the pre-configured credentials:
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-mono space-y-1 text-slate-700">
                <p>Hospital: <span className="text-sky-700 font-bold">HOSP-DEL-101</span></p>
                <p>Staff ID: <span className="text-sky-700 font-bold">DOC-RAMAN-402</span></p>
                <p>Password: <span className="text-sky-700 font-bold">demo123</span></p>
              </div>
              <button
                onClick={() => {
                  handle1ClickDemoLogin();
                  setShowForgotPasswordModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Apply Demo Credentials &amp; Login
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // MAIN HOSPITAL WORKSPACE INTERFACE
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800">

      {/* Floating Simulated Patient Phone SMS Drawer (Floating representation of the Patient's Mobile SMS) */}
      {showSmsBanner && (
        <div className="sticky top-16 z-40 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white px-4 py-3 shadow-xl border-b border-indigo-500/30 animate-in slide-in-from-top-4 duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <Smartphone className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                    Simulated SMS Notification on Patient's Mobile ({activePatient.phone})
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Delivered
                  </span>
                  <span className="text-amber-400 text-xs font-mono font-bold">
                    ⏱️ Expires in {formatCountdown(otpCountdown)}
                  </span>
                </div>
                <p className="text-xs text-slate-200 mt-0.5 font-mono">
                  &ldquo;Setu247 Health: <strong>{hospitalProfile.name.split(',')[0]}</strong> requests access to your medical records for <em>{treatmentPurpose}</em>. Verification OTP is <strong className="text-amber-400 text-sm tracking-widest bg-amber-400/10 px-1.5 py-0.5 rounded">{simulatedOtp || '482910'}</strong>. Valid for 5 mins. Do not share with unauthorized persons.&rdquo;
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAutoFillOtp}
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

      {/* Hospital Workspace Top Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-16 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            
            {/* Hospital Branding & Context */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-600 text-white flex items-center justify-center shadow-sm flex-shrink-0">
                <Building2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base font-bold text-slate-900 tracking-tight">
                    {hospitalProfile.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    NABH &amp; ABDM Accredited
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Stethoscope className="w-3.5 h-3.5 text-sky-600" />
                    Duty Officer: <strong>{hospitalProfile.staffName}</strong>
                  </span>
                  <span>&bull;</span>
                  <span className="text-sky-700 font-semibold bg-sky-50 px-2 py-0.5 rounded border border-sky-200 text-[11px]">
                    {hospitalProfile.department}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions in Header */}
            <div className="flex items-center gap-2 self-end md:self-auto flex-wrap">
              {isUnlocked && (
                <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>EHR Active: <strong>{activePatient.name}</strong></span>
                </div>
              )}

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

              <button
                onClick={() => {
                  setIsAuthenticated(false);
                  showToast('info', 'Logged Out', 'Hospital staff session ended.');
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer flex items-center gap-1"
                title="Sign out of hospital terminal"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 w-full flex-1 flex flex-col md:flex-row gap-4 sm:gap-6 items-start">
        
        {/* ======================================================== */}
        {/* SIDEBAR NAVIGATION */}
        {/* ======================================================== */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-3 sm:space-y-4 md:sticky md:top-20 md:self-start md:max-h-[calc(100vh-88px)] md:overflow-y-auto no-scrollbar">
          
          {/* Staff Quick Profile Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-slate-200 shadow-xs space-y-2 sm:space-y-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-cyan-600 text-white font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs flex-shrink-0">
                RS
              </div>
              <div className="overflow-hidden">
                <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">{hospitalProfile.staffName}</h3>
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono">{hospitalProfile.staffId}</p>
              </div>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 text-[10px] sm:text-[11px] space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Hospital ID:</span>
                <span className="font-mono font-bold text-slate-700">{hospitalProfile.hospitalId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">NABH Cert:</span>
                <span className="font-bold text-emerald-600">Active</span>
              </div>
            </div>
          </div>

          {/* Nav List - Swipeable on Mobile (< md), Vertical on Desktop */}
          <nav className="bg-white rounded-2xl sm:rounded-3xl p-1.5 sm:p-2.5 border border-slate-200 shadow-xs flex md:flex-col gap-1 overflow-x-auto no-scrollbar text-xs font-semibold">
            
            <button
              onClick={() => setActiveNavTab('dashboard')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'dashboard'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Activity className="w-4 h-4 flex-shrink-0" />
                <span>Dashboard Overview</span>
              </div>
            </button>

            <button
              onClick={() => setActiveNavTab('revenue')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'revenue'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Receipt className="w-4 h-4 flex-shrink-0" />
                <span>Revenue &amp; Billing</span>
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                activeNavTab === 'revenue' ? 'bg-sky-500 text-white' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}>
                ₹12.2L
              </span>
            </button>

            <button
              onClick={() => setActiveNavTab('verify-otp')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'verify-otp'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <KeyRound className="w-4 h-4 flex-shrink-0" />
                <span>Patient Verification (OTP)</span>
              </div>
              {otpSent && !isUnlocked && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping ml-1 flex-shrink-0" />
              )}
            </button>

            <button
              onClick={() => {
                if (!isUnlocked) {
                  showToast('warning', 'Patient Locked', 'Please verify patient via OTP first.');
                  setActiveNavTab('verify-otp');
                } else {
                  setActiveNavTab('patient-ehr');
                }
              }}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'patient-ehr'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : isUnlocked
                  ? 'text-sky-700 bg-sky-50/70 hover:bg-sky-100/70'
                  : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <FileText className="w-4 h-4 flex-shrink-0" />
                <span>Active Patient EHR</span>
              </div>
              {isUnlocked && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 ml-1 flex-shrink-0" />
              )}
            </button>

            <button
              onClick={() => setActiveNavTab('recent-patients')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'recent-patients'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Users className="w-4 h-4 flex-shrink-0" />
                <span>Recent Patients</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 ml-1 flex-shrink-0">3</span>
            </button>

            <button
              onClick={() => setActiveNavTab('lab-directory')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'lab-directory'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <FlaskConical className="w-4 h-4 flex-shrink-0" />
                <span>Laboratory Directory</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 ml-1 flex-shrink-0">{labReports.length}</span>
            </button>

            <button
              onClick={() => setActiveNavTab('prescriptions-dir')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'prescriptions-dir'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Pill className="w-4 h-4 flex-shrink-0" />
                <span>Prescriptions Directory</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 ml-1 flex-shrink-0">{prescriptions.length}</span>
            </button>

            <button
              onClick={() => setActiveNavTab('timeline')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'timeline'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <History className="w-4 h-4 flex-shrink-0" />
                <span>Medical Timeline</span>
              </div>
            </button>

            <button
              onClick={() => setActiveNavTab('add-record')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'add-record'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <FilePlus2 className="w-4 h-4 flex-shrink-0" />
                <span>Add Record</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 ml-1 flex-shrink-0" />
            </button>

            <button
              onClick={() => setActiveNavTab('audit-log')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'audit-log'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>Compliance Log</span>
              </div>
            </button>

            <button
              onClick={() => setActiveNavTab('profile-certs')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'profile-certs'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Hospital className="w-4 h-4 flex-shrink-0" />
                <span>Hospital Profile</span>
              </div>
            </button>

            <button
              onClick={() => setActiveNavTab('support')}
              className={`flex-shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeNavTab === 'support'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <LifeBuoy className="w-4 h-4 flex-shrink-0 text-sky-500" />
                <span>Support & Helpdesk</span>
              </div>
            </button>

          </nav>

          {/* Quick ABDM Privacy Notice */}
          <div className="p-3.5 rounded-3xl bg-slate-200/60 border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
              <span>Consent &amp; Privacy Policy</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Medical records are encrypted at rest and in transit. Access is granted strictly on OTP verification and recorded in the audit trail.
            </p>
          </div>

        </aside>

        {/* ======================================================== */}
        {/* MAIN DYNAMIC CONTENT AREA */}
        {/* ======================================================== */}
        <main className="flex-1 min-w-0 space-y-6">
          
          {/* -------------------------------------------------------- */}
          {/* SECTION 1: DASHBOARD OVERVIEW */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Welcome & Quick Search Banner */}
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-card border border-slate-200/80 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                      Hospital Information System (HIS) Terminal
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                      Welcome, {hospitalProfile.staffName}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {hospitalProfile.name} &bull; {hospitalProfile.roleTitle}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveNavTab('verify-otp')}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 cursor-pointer flex items-center gap-1.5 self-start sm:self-auto transition-all"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Search &amp; Verify Patient</span>
                  </button>
                </div>

                {/* Search Bar Input */}
                <form onSubmit={handleSearchPatient} className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
                  <Search className="w-4 h-4 text-slate-400 ml-2" />
                  <input
                    type="text"
                    value={patientSearchInput}
                    onChange={(e) => setPatientSearchInput(e.target.value)}
                    placeholder="Enter Patient ID, ABHA ID (e.g. 91-8849-2011-4029), or mobile to verify..."
                    className="flex-1 bg-transparent px-2 py-1 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Lookup
                  </button>
                </form>
              </div>

              {/* 6 KPI Cards including Revenue */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Total Accessed</span>
                  <span className="text-2xl font-black text-slate-900 font-mono block">142</span>
                  <span className="text-[10px] text-sky-600 font-semibold">+12 today</span>
                </div>

                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Pending OTP</span>
                  <span className="text-2xl font-black text-amber-600 font-mono block">2</span>
                  <span className="text-[10px] text-amber-600 font-semibold">Consent queue</span>
                </div>

                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Lab Reports</span>
                  <span className="text-2xl font-black text-slate-900 font-mono block">{labReports.length}</span>
                  <span className="text-[10px] text-slate-500">Diagnostic feed</span>
                </div>

                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Prescriptions</span>
                  <span className="text-2xl font-black text-slate-900 font-mono block">{prescriptions.length}</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">Active Rx records</span>
                </div>

                <div 
                  onClick={() => setActiveNavTab('revenue')}
                  className="p-4 rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/80 shadow-xs space-y-1 cursor-pointer hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">Gross Revenue</span>
                    <Receipt className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-2xl font-black text-emerald-950 font-mono block">₹12.2L</span>
                  <span className="text-[10px] text-emerald-700 font-semibold">91.9% Realized &bull; View &rarr;</span>
                </div>

                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Compliance</span>
                  <span className="text-2xl font-black text-emerald-600 font-mono block">100%</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">ABDM &amp; HIPAA</span>
                </div>
              </div>

              {/* Grid: Recent Patient Records & Hospital Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Recent Patient Records (2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">Recent Patient Records</h3>
                      <p className="text-xs text-slate-500">Verified clinical encounters at {hospitalProfile.name}</p>
                    </div>
                    <button
                      onClick={() => setActiveNavTab('recent-patients')}
                      className="text-xs text-sky-600 font-bold hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {INITIAL_PATIENT_USERS.slice(0, 3).map((pat) => (
                      <div
                        key={pat.id}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-slate-100/80 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={pat.avatar}
                            alt={pat.name}
                            className="w-10 h-10 rounded-2xl object-cover border border-slate-300 shadow-xs"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-xs text-slate-900">{pat.name}</h4>
                              <span className="text-[10px] font-mono text-slate-500 font-bold bg-slate-200 px-1.5 py-0.2 rounded">
                                {pat.bloodGroup}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 font-mono">{pat.abhaId || pat.phone}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setActivePatient(pat);
                              setPatientSearchInput(pat.abhaId || pat.phone);
                              setActiveNavTab('verify-otp');
                              setOtpSent(false);
                            }}
                            className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-sky-50 hover:text-sky-700 hover:border-sky-300 text-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <KeyRound className="w-3 h-3 text-sky-600" />
                            <span>Verify OTP</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications & System Alerts (1 col) */}
                <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-slate-900">Hospital Alerts</h3>
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 space-y-1">
                      <span className="font-bold text-rose-800 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                        <span>Critical Lab Notification</span>
                      </span>
                      <p className="text-[11px] text-rose-950 leading-relaxed">
                        Arjun Sharma: Borderline LDL elevation (144 mg/dL). Statin adherence check required.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 space-y-1">
                      <span className="font-bold text-sky-800 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                        <span>ABDM Audit Completed</span>
                      </span>
                      <p className="text-[11px] text-slate-900 leading-relaxed">
                        Bi-annual clinical compliance verified with 100% consent rate across OPD bays.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span>Pending OTP Expiry Notice</span>
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Consent request for Patient PAT-DEL-8819 expires in 3 minutes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Financial & Revenue Highlights Banner */}
                <div className="col-span-1 lg:col-span-3 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold uppercase tracking-wider">
                        HIS Fiscal Ledger
                      </span>
                      <span className="text-[10px] text-slate-300 font-medium">Real-time collections</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      Hospital Revenue Realization: ₹11.24 Lakhs (91.9%)
                    </h3>
                    <p className="text-xs text-slate-300 max-w-xl">
                      Tracking Inpatient (IPD), ICU Critical Care, Cath Lab procedures, and Star Health / PM-JAY cashless claims across {hospitalProfile.name}.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveNavTab('revenue')}
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap self-start md:self-auto"
                  >
                    <Receipt className="w-4 h-4 text-slate-950" />
                    <span>View Revenue &amp; Billing Ledger &rarr;</span>
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION: HOSPITAL REVENUE & FINANCIAL MANAGEMENT */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'revenue' && (
            <HospitalRevenueManager
              invoices={hospitalInvoices}
              hospitalProfile={hospitalProfile}
              onAddInvoice={handleAddHospitalInvoice}
              onUpdateInvoiceStatus={handleUpdateHospitalInvoiceStatus}
            />
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 2: PATIENT SEARCH & VERIFICATION (OTP) */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'verify-otp' && (
            <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
              
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Title */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                      <span>ABDM Consent Gateway</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                      Patient Search &amp; OTP Identity Verification
                    </h2>
                    <p className="text-xs text-slate-500">
                      Search by Health ID, ABHA, or mobile. Verify via secure one-time password before records are displayed.
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded-lg border border-slate-200">
                    Step {!otpSent ? '1 of 2' : '2 of 2'}
                  </span>
                </div>

                {/* Step 1: Identifier Input & Search */}
                <form onSubmit={handleSearchPatient} className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Enter Patient Health ID / ABHA / Mobile Number
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={patientSearchInput}
                        onChange={(e) => setPatientSearchInput(e.target.value)}
                        placeholder="e.g. 91-8849-2011-4029 or +91 98112 04029"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-sm"
                    >
                      Search Patient
                    </button>
                  </div>
                </form>

                {/* Quick Demo Patients Chips */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Quick Sample Patients for Demo:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INITIAL_PATIENT_USERS.slice(0, 3).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setActivePatient(p);
                          setSearchedPatientPreview(p);
                          setPatientSearchInput(p.abhaId || p.phone);
                          setOtpSent(false);
                          setEnteredOtp('');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                          searchedPatientPreview?.id === p.id
                            ? 'bg-sky-50 text-sky-800 border-sky-300 ring-1 ring-sky-400'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        <User className="w-3 h-3 text-sky-600" />
                        <span>{p.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({p.bloodGroup})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Minimal Identity Confirmation Preview (Masked Data) */}
                {searchedPatientPreview && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Minimal Identity Confirmation Preview
                      </span>
                      <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                        Pending Verification
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Masked Name</span>
                        <span className="font-bold font-mono text-slate-900">{maskName(searchedPatientPreview.name)}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Masked Mobile</span>
                        <span className="font-bold font-mono text-slate-900">{maskPhone(searchedPatientPreview.phone)}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Masked ABHA</span>
                        <span className="font-bold font-mono text-slate-900">{maskAbha(searchedPatientPreview.abhaId)}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Demographics</span>
                        <span className="font-bold text-slate-900">{searchedPatientPreview.age} Yrs &bull; {searchedPatientPreview.gender}</span>
                      </div>
                    </div>

                    {/* Purpose of Access & Scope Selection */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Treatment Purpose (Mandatory)
                        </label>
                        <select
                          value={treatmentPurpose}
                          onChange={(e) => setTreatmentPurpose(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-medium text-xs bg-white"
                        >
                          <option value="Emergency & Acute Clinical Care">Emergency &amp; Acute Clinical Care</option>
                          <option value="OPD Consultation & Clinical Review">OPD Consultation &amp; Clinical Review</option>
                          <option value="Inpatient Ward Admission">Inpatient Ward Admission</option>
                          <option value="Diagnostic Lab & Pathology Investigation">Diagnostic Lab &amp; Pathology Investigation</option>
                          <option value="Pre-Operative Surgical Evaluation">Pre-Operative Surgical Evaluation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Consent Scope
                        </label>
                        <select
                          value={consentScope}
                          onChange={(e) => setConsentScope(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-medium text-xs bg-white"
                        >
                          <option value="Comprehensive Health History (Consults, Labs, Rx, Imaging)">My Health Records</option>
                          <option value="Diagnostic & Pathology Reports Only">My Test Reports</option>
                          <option value="Active Prescriptions & Allergy Safety Scope">My Medicines</option>
                        </select>
                      </div>
                    </div>

                    {/* Action: Send OTP */}
                    {!otpSent && (
                      <button
                        onClick={handleSendOtp}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Verification OTP to Patient's Mobile</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Step 3: Enter & Verify OTP */}
                {otpSent && (
                  <form onSubmit={handleVerifyOtp} className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-4 animate-in zoom-in-95">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-sky-900 flex items-center gap-1.5">
                        <KeyRound className="w-4 h-4 text-sky-600" />
                        <span>Enter 6-Digit One-Time Password (OTP)</span>
                      </span>
                      <span className="font-mono text-xs font-bold text-rose-600 bg-white px-2 py-0.5 rounded border border-rose-200">
                        ⏱️ {formatCountdown(otpCountdown)}
                      </span>
                    </div>

                    <div>
                      <input
                        type="text"
                        maxLength={6}
                        value={enteredOtp}
                        onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="••••••"
                        className="w-full text-center tracking-[0.5em] text-2xl font-mono font-black py-3 rounded-xl border border-sky-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                      <p className="text-[11px] text-sky-800 mt-1.5 text-center">
                        Code sent to {maskPhone(activePatient.phone)}. Valid for 5 minutes.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={isVerifying}
                        className="flex-1 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                      >
                        {isVerifying ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                        <span>{isVerifying ? 'Verifying with ABDM...' : 'Verify OTP & Access Records'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="px-3.5 py-3 rounded-xl border border-sky-300 bg-white hover:bg-sky-50 text-sky-700 font-bold text-xs cursor-pointer"
                        title="Resend code"
                      >
                        Resend
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span>Rate limiting: Max 3 resends</span>
                      <span>{remainingAttempts} attempt(s) remaining</span>
                    </div>
                  </form>
                )}

              </div>

            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 3: PATIENT MEDICAL RECORD DASHBOARD (EHR) */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'patient-ehr' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              
              {/* Unlocked Patient Header Banner */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={activePatient.avatar}
                    alt={activePatient.name}
                    className="w-14 h-14 rounded-3xl object-cover border-2 border-teal-500 shadow-xs flex-shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg font-black text-slate-900">{activePatient.name}</h2>
                      <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                        Blood: {activePatient.bloodGroup}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>OTP Consent Verified</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 font-mono">
                      ABHA: <strong>{activePatient.abhaId || '91-8849-2011-4029'}</strong> &bull; {activePatient.age} Yrs &bull; {activePatient.gender} &bull; Tel: {activePatient.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start md:self-auto">
                  <button
                    onClick={() => {
                      setActiveNavTab('add-record');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Record</span>
                  </button>

                  <button
                    onClick={handleLockSession}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5"
                    title="Lock session"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Lock Session</span>
                  </button>
                </div>
              </div>

              {/* ABDM Consent Authorization Status Banner */}
              <div className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                isConsentActive 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}>
                <div className="flex items-center gap-2.5">
                  {isConsentActive ? (
                    <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs">
                        {isConsentActive ? 'Patient ABDM Digital Consent Active (Read-Only Access)' : 'Patient Consent Revoked / Expired'}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                        isConsentActive ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}>
                        {isConsentActive ? 'Authorized' : 'Restricted'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {isConsentActive 
                        ? `Citizen Arjun Sharma has authorized access until ${hospitalConsent?.expiresAt}. Unshared categories are restricted.`
                        : 'Citizen has explicitly revoked or expired medical record sharing for Apollo Hospital.'}
                    </p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] font-mono text-slate-500 block">Grant ID: {hospitalConsent?.id || 'CONSENT-REVOKED'}</span>
                </div>
              </div>

              {!isConsentActive ? (
                <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-sm text-center space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto">
                    <ShieldAlert className="w-8 h-8" />
                  </div>
                  <div className="max-w-md mx-auto space-y-1">
                    <h3 className="text-base font-extrabold text-slate-900">Access Restricted by Patient</h3>
                    <p className="text-xs text-slate-500">
                      Patient Arjun Sharma has explicitly revoked data sharing consent for Apollo Multispecialty Hospital.
                      In compliance with ABDM and digital healthcare data sovereignty policies, clinical records cannot be accessed.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-mono text-slate-600">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Status: Consent Revoked / Expired</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Dossier Navigation Tabs */}
                  <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 overflow-x-auto text-xs font-bold scrollbar-none shadow-2xs">
                    {[
                      { id: 'profile', label: 'Patient Profile & Alerts', icon: User },
                      { id: 'history', label: 'Medical History', icon: History },
                      { id: 'labs', label: `Lab Reports (${labReports.length})`, icon: FlaskConical },
                      { id: 'prescriptions', label: `Prescriptions (${prescriptions.length})`, icon: Pill },
                      { id: 'diagnoses', label: `Diagnoses & Care (${medicalRecords.length})`, icon: Stethoscope },
                      { id: 'imaging', label: `Imaging & Scans (${imagingDocs.length})`, icon: FileCheck2 },
                      { id: 'timeline', label: 'Medical Timeline', icon: CalendarDays }
                    ].map(tab => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setEhrSubTab(tab.id as EhrDossierSubTab)}
                          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl whitespace-nowrap cursor-pointer transition-all ${
                            ehrSubTab === tab.id
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* ---------------------------------------------------- */}
                  {/* SUBTAB A: PATIENT PROFILE & ALERTS */}
                  {/* ---------------------------------------------------- */}
                  {ehrSubTab === 'profile' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-150">
                  
                  {/* Left 2 Cols: Demographics & Conditions */}
                  <div className="md:col-span-2 space-y-4">
                    {isCatPermitted('basic_info') ? (
                      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                        <h3 className="font-extrabold text-sm text-slate-900">Demographic Profile &amp; Contact</h3>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Full Legal Name</span>
                            <span className="font-bold text-slate-900 mt-0.5 block">{activePatient.name}</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Date of Birth &amp; Age</span>
                            <span className="font-bold text-slate-900 mt-0.5 block">12 Mar 1990 ({activePatient.age} Yrs)</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Gender</span>
                            <span className="font-bold text-slate-900 mt-0.5 block">{activePatient.gender}</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Blood Group</span>
                            <span className="font-black text-rose-600 font-mono mt-0.5 block">{activePatient.bloodGroup}</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Mobile Contact</span>
                            <span className="font-mono font-bold text-slate-900 mt-0.5 block">{activePatient.phone}</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">ABHA Number</span>
                            <span className="font-mono font-bold text-sky-700 mt-0.5 block">{activePatient.abhaId || '91-8849-2011-4029'}</span>
                          </div>
                        </div>

                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                          <span className="text-[10px] font-bold uppercase text-slate-400 block">Residential Address</span>
                          <p className="font-medium text-slate-700 mt-0.5">
                            Apartment 402, Tower B, Palm Springs, Golf Course Road, Gurugram, NCR - 122002
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs text-center space-y-2 py-8">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                          <Lock className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold text-xs text-slate-800">Basic Demographics &amp; Vitals Not Shared</h4>
                        <p className="text-[11px] text-slate-400">Citizen has restricted basic demographic and vitals data access.</p>
                      </div>
                    )}

                    {/* Allergies & Conditions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {isCatPermitted('allergies') ? (
                        <div className="bg-white rounded-3xl p-5 border border-rose-200/80 shadow-xs space-y-2">
                          <span className="text-xs font-extrabold uppercase text-rose-800 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Documented Drug Allergies</span>
                          </span>
                          <ul className="text-xs text-slate-800 space-y-1 font-semibold">
                            <li className="p-2 rounded-xl bg-rose-50 text-rose-900">⚠️ Penicillin (Severe Anaphylactoid Urticaria)</li>
                            <li className="p-2 rounded-xl bg-rose-50 text-rose-900">⚠️ Sulfa Antibiotics (Cutaneous rash)</li>
                          </ul>
                        </div>
                      ) : (
                        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex items-center gap-2.5">
                          <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          <span className="text-xs text-slate-500 italic">Documented Drug Allergies: Not shared by patient</span>
                        </div>
                      )}

                      {isCatPermitted('conditions') ? (
                        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-2">
                          <span className="text-xs font-extrabold uppercase text-slate-700 flex items-center gap-1">
                            <Activity className="w-3.5 h-3.5 text-sky-600" />
                            <span>Chronic Medical Conditions</span>
                          </span>
                          <ul className="text-xs text-slate-800 space-y-1 font-semibold">
                            <li className="p-2 rounded-xl bg-slate-50 text-slate-800">• Essential Hypertension (Stage 1, Controlled)</li>
                            <li className="p-2 rounded-xl bg-slate-50 text-slate-800">• Hyperlipidemia (Under Statin Therapy)</li>
                          </ul>
                        </div>
                      ) : (
                        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex items-center gap-2.5">
                          <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          <span className="text-xs text-slate-500 italic">Chronic Medical Conditions: Not shared by patient</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right 1 Col: Emergency Contact & Consent Summary */}
                  <div className="space-y-4">
                    {isCatPermitted('emergency_contacts') ? (
                      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3">
                        <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">
                          Authorized Emergency Contact
                        </h4>
                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                          <span className="text-slate-400 block text-[10px]">Name &amp; Relationship</span>
                          <p className="font-bold text-slate-900">Dr. Sunita Sharma (Spouse)</p>
                          <p className="font-mono text-slate-700">+91 98111 20491</p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex items-center gap-2.5">
                        <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span className="text-xs text-slate-500 italic">Emergency Contact: Not shared by patient</span>
                      </div>
                    )}

                    {isCatPermitted('insurance') ? (
                      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3">
                        <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">
                          Health Insurance &amp; TPA
                        </h4>
                        <div className="p-3 rounded-2xl bg-sky-50/60 border border-sky-200 text-xs space-y-1">
                          <span className="font-bold text-sky-900">Star Health Comprehensive</span>
                          <p className="font-mono text-[11px] text-slate-600">Policy #SH-99201-901</p>
                          <p className="text-[10px] text-sky-800 font-semibold">Sum Insured: ₹15,00,000 (Cashless Active)</p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex items-center gap-2.5">
                        <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span className="text-xs text-slate-500 italic">Insurance Policies: Not shared by patient</span>
                      </div>
                    )}

                    <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-card border border-slate-200/80 space-y-3 text-xs">
                      <div className="flex items-center gap-1.5 text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200 font-bold uppercase text-[10px] tracking-wider w-fit">
                        <ShieldCheck className="w-4 h-4 text-sky-600" />
                        <span>Active ABDM Consent Grant</span>
                      </div>
                      <div className="space-y-1.5 text-[11px] text-slate-600">
                        <p><strong>Purpose:</strong> {treatmentPurpose}</p>
                        <p><strong>Scope:</strong> {getConsentScopeLabel(consentScope)}</p>
                        <p><strong>Hospital:</strong> {hospitalProfile.name}</p>
                        <p><strong>Duty Clinician:</strong> {hospitalProfile.staffName}</p>
                        <p><strong>Session TTL:</strong> 45 mins auto-expire</p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB B: MEDICAL HISTORY */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'history' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {!isCatPermitted('surgeries') && !isCatPermitted('conditions') ? (
                    <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xs text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-base text-slate-800">Medical History &amp; Surgeries Not Shared</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Citizen has restricted past surgical procedures and prior admissions from this hospital under ABDM consent settings.
                      </p>
                    </div>
                  ) : (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Comprehensive Medical &amp; Surgical History</h3>
                        <p className="text-xs text-slate-500">Verified inpatient admissions, surgical procedures, and family medical pedigree</p>
                      </div>
                      <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-xl">
                        {medicalRecords.length} Recorded Encounters
                      </span>
                    </div>

                    <div className="space-y-3">
                      {medicalRecords.map((rec) => (
                        <div
                          key={rec.id}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs hover:border-sky-300 transition-colors"
                        >
                          <div className="flex items-start justify-between flex-wrap gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 text-[11px]">
                                  {rec.type}
                                </span>
                                <span className="font-mono font-bold text-slate-500 text-[11px]">{rec.icdCode}</span>
                              </div>
                              <h4 className="font-black text-sm text-slate-900 mt-1">{rec.diagnosis}</h4>
                            </div>

                            <span className="font-mono text-[11px] text-slate-500 font-semibold">{rec.date}</span>
                          </div>

                          <p className="text-slate-700 leading-relaxed text-[11px]">
                            {rec.summary}
                          </p>

                          <div className="flex items-center justify-between pt-1 border-t border-slate-200/80 text-[11px] text-slate-500 flex-wrap gap-1">
                            <span>Facility: <strong>{rec.hospitalName}</strong> &bull; Attending: <strong>{rec.doctorName}</strong> ({rec.specialty})</span>
                            <button
                              onClick={() => setViewingRecordDetail(rec)}
                              className="text-sky-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
                            >
                              <span>View Clinical Summary</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Family Medical History Box */}
                    <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-200 text-xs space-y-1.5">
                      <span className="font-extrabold text-sky-900 uppercase tracking-wider text-[10px] block">
                        Family Medical History &amp; Genetic Predispositions
                      </span>
                      <p className="text-slate-700 leading-relaxed text-[11px]">
                        <strong>Paternal:</strong> Father diagnosed with Coronary Artery Disease (CAD); underwent CABG at age 62. Essential hypertension.<br />
                        <strong>Maternal:</strong> Mother diagnosed with Type 2 Diabetes Mellitus at age 56 on oral hypoglycemics.<br />
                        <strong>Siblings:</strong> 1 brother (healthy, no cardiovascular or metabolic diagnoses).
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB C: LABORATORY REPORTS */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'labs' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {!isCatPermitted('labs') ? (
                    <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xs text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-base text-slate-800">Laboratory Reports Not Shared by Patient</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Citizen has not authorized access to diagnostic and pathology reports under the active ABDM consent policy.
                      </p>
                    </div>
                  ) : (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Laboratory &amp; Diagnostic Pathology Reports</h3>
                        <p className="text-xs text-slate-500">Hematology, LFT, KFT, Metabolic, Lipid Profile, and Clinical Pathology</p>
                      </div>
                      <span className="text-xs font-mono font-bold bg-sky-50 text-sky-700 px-2.5 py-1 rounded-xl border border-sky-200">
                        {labReports.length} Reports Verified
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {labReports.map((report) => (
                        <div
                          key={report.id}
                          className={`p-4 rounded-3xl border shadow-2xs space-y-3 transition-all ${
                            report.isAbnormal ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between flex-wrap gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                                  {report.category}
                                </span>
                                {report.isAbnormal ? (
                                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                                    <span>Abnormal Value Flagged</span>
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                    <span>Within Normal Range</span>
                                  </span>
                                )}
                              </div>
                              <h4 className="font-extrabold text-sm text-slate-900 mt-1">{report.title}</h4>
                              <p className="text-[11px] text-slate-500">Lab: {report.facility} &bull; Verified: {report.verifiedBy}</p>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs text-slate-500 font-semibold">{report.date}</span>
                              <button
                                onClick={() => setViewingLabReport(report)}
                                className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1 shadow-2xs"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Inspect Parameters</span>
                              </button>
                            </div>
                          </div>

                          {/* Quick Preview Table of Top Parameters */}
                          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
                            <table className="w-full text-left text-xs">
                              <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200/80">
                                <tr>
                                  <th className="p-2.5">Parameter Name</th>
                                  <th className="p-2.5">Observed Result</th>
                                  <th className="p-2.5">Biological Reference Range</th>
                                  <th className="p-2.5">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 text-[11px]">
                                {report.parameters.slice(0, 4).map((p, idx) => (
                                  <tr key={idx} className="hover:bg-slate-50/60">
                                    <td className="p-2.5 font-semibold text-slate-900">{p.name}</td>
                                    <td className="p-2.5 font-bold font-mono text-slate-800">
                                      {p.value} <span className="text-[10px] text-slate-400">{p.unit}</span>
                                    </td>
                                    <td className="p-2.5 text-slate-500 font-mono">{p.range} {p.unit}</td>
                                    <td className="p-2.5">
                                      {p.status === 'high' ? (
                                        <span className="font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[10px]">
                                          ▲ High
                                        </span>
                                      ) : p.status === 'low' ? (
                                        <span className="font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 text-[10px]">
                                          ▼ Low
                                        </span>
                                      ) : (
                                        <span className="font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 text-[10px]">
                                          ✓ Normal
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {/* Impression summary */}
                          <p className="text-[11px] text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <strong>Impression:</strong> &ldquo;{report.impression}&rdquo;
                          </p>

                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB D: PRESCRIPTIONS & MEDICATIONS */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'prescriptions' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {!isCatPermitted('prescriptions') ? (
                    <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xs text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-base text-slate-800">Prescriptions &amp; Medications Not Shared</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Patient has restricted prescription history from this healthcare facility under active ABDM consent policy.
                      </p>
                    </div>
                  ) : (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Prescribed Medications &amp; Outpatient Orders</h3>
                        <p className="text-xs text-slate-500">Active maintenance regimens, completed courses, and discontinued therapies</p>
                      </div>
                      <span className="text-xs font-mono font-bold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-xl border border-amber-200">
                        {prescriptions.length} Prescriptions Recorded
                      </span>
                    </div>

                    <div className="space-y-4">
                      {prescriptions.map((rx) => (
                        <div
                          key={rx.id}
                          className="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs space-y-3"
                        >
                          <div className="flex items-start justify-between flex-wrap gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  rx.status === 'Active' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                                  rx.status === 'Completed' ? 'bg-slate-200 text-slate-700' : 'bg-rose-100 text-rose-700'
                                }`}>
                                  {rx.status}
                                </span>
                                <span className="font-mono text-xs font-bold text-slate-500">{rx.id}</span>
                              </div>
                              <h4 className="font-extrabold text-sm text-slate-900 mt-1">{rx.diagnosis}</h4>
                              <p className="text-[11px] text-slate-500">
                                Prescribed by: <strong>{rx.doctorName}</strong> ({rx.specialty}) &bull; {rx.hospital}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs text-slate-500 font-semibold">{rx.date}</span>
                              <button
                                onClick={() => setViewingPrescription(rx)}
                                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1 shadow-2xs"
                              >
                                <Eye className="w-3.5 h-3.5 text-sky-600" />
                                <span>View Document</span>
                              </button>
                            </div>
                          </div>

                          {/* Medications Table */}
                          <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200">
                            <table className="w-full text-left text-xs">
                              <thead className="bg-slate-100/70 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                                <tr>
                                  <th className="p-2.5">Medicine &amp; Strength</th>
                                  <th className="p-2.5">Dosage</th>
                                  <th className="p-2.5">Frequency &amp; Timing</th>
                                  <th className="p-2.5">Route</th>
                                  <th className="p-2.5">Duration</th>
                                  <th className="p-2.5">Clinical Instructions</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 text-[11px]">
                                {rx.medications.map((m, idx) => (
                                  <tr key={idx} className="hover:bg-slate-50">
                                    <td className="p-2.5 font-bold text-slate-900">💊 {m.name}</td>
                                    <td className="p-2.5 font-mono">{m.dosage}</td>
                                    <td className="p-2.5 text-slate-700">{m.frequency}</td>
                                    <td className="p-2.5 text-slate-600 font-mono">{m.route}</td>
                                    <td className="p-2.5 font-semibold text-sky-700">{m.duration}</td>
                                    <td className="p-2.5 text-slate-500 italic">{m.instructions}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <p className="text-[11px] text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200">
                            <strong>Doctor's Dietary &amp; Lifestyle Advice:</strong> {rx.advice}
                          </p>

                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB E: DIAGNOSES & TREATMENT */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'diagnoses' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Clinical Diagnoses &amp; Treatment Plans</h3>
                        <p className="text-xs text-slate-500">Documented ICD-10 codifications, inpatient discharge summaries, and operative notes</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveNavTab('add-record');
                          setRecordFormType('diagnosis');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1 shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Diagnosis</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {medicalRecords.map((item) => (
                        <div key={item.id} className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-2.5">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                                  {item.type}
                                </span>
                                <span className="font-mono text-xs font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                                  {item.icdCode}
                                </span>
                              </div>
                              <h4 className="font-extrabold text-sm text-slate-900 mt-1">{item.diagnosis}</h4>
                            </div>
                            <span className="font-mono text-xs text-slate-500 font-semibold">{item.date}</span>
                          </div>

                          <div className="p-3 rounded-2xl bg-white border border-slate-200 text-xs space-y-1.5">
                            <p className="text-slate-800 font-medium"><strong>Clinical Course &amp; Summary:</strong> {item.summary}</p>
                            <p className="text-slate-700"><strong>Treatment Given:</strong> {item.treatmentGiven}</p>
                            <p className="text-sky-800 italic"><strong>Discharge &amp; Follow-up Advice:</strong> {item.dischargeAdvice}</p>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                            <span>Hospital: {item.hospitalName} &bull; Attending: {item.doctorName}</span>
                            <span className="font-mono">{item.id}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB F: IMAGING & OTHER DOCUMENTS */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'imaging' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {!isCatPermitted('imaging') ? (
                    <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xs text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-base text-slate-800">Imaging &amp; Radiology Scans Not Shared</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Citizen has restricted access to X-Ray, MRI, CT, and Ultrasound records under active ABDM consent controls.
                      </p>
                    </div>
                  ) : (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Radiology, Imaging &amp; Diagnostic Documents</h3>
                        <p className="text-xs text-slate-500">High-resolution MRI, CT, digital radiographs, ultrasound, and ECG recordings</p>
                      </div>
                      <span className="text-xs font-mono font-bold bg-purple-50 text-purple-700 px-2.5 py-1 rounded-xl border border-purple-200">
                        {imagingDocs.length} Imaging Scans Archived
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {imagingDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                                {doc.modality}
                              </span>
                              <span className="font-mono text-xs text-slate-500 font-semibold">{doc.date}</span>
                            </div>

                            <h4 className="font-extrabold text-sm text-slate-900">{doc.title}</h4>
                            <p className="text-[11px] text-slate-500">Center: {doc.facility} &bull; {doc.radiologist}</p>

                            <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-2xl border border-slate-200/80">
                              <strong>Findings:</strong> {doc.findings}
                            </p>

                            <p className="text-[11px] text-sky-800 italic bg-sky-50 p-2.5 rounded-xl border border-sky-200">
                              <strong>Impression:</strong> &ldquo;{doc.impression}&rdquo;
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                            <span className="font-mono text-[10px] text-slate-400">{doc.pdfFilename}</span>
                            <button
                              onClick={() => setViewingImagingDoc(doc)}
                              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1 shadow-2xs"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View Scan Dossier</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

              {/* ---------------------------------------------------- */}
              {/* SUBTAB G: MEDICAL TIMELINE */}
              {/* ---------------------------------------------------- */}
              {ehrSubTab === 'timeline' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">Chronological Medical Timeline</h3>
                        <p className="text-xs text-slate-500">Multi-facility clinical progression across admissions, labs, Rx, and surgery</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={timelineFilterType}
                          onChange={(e) => setTimelineFilterType(e.target.value)}
                          className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 font-semibold text-slate-700"
                        >
                          <option value="All">All Record Types</option>
                          <option value="Consultation">Consultation</option>
                          <option value="Laboratory">Laboratory</option>
                          <option value="Prescription">Prescription</option>
                          <option value="Admission">Admission</option>
                          <option value="Imaging">Imaging</option>
                          <option value="Diagnosis">Diagnosis</option>
                        </select>
                      </div>
                    </div>

                    {/* Timeline List */}
                    <div className="relative pl-6 border-l-2 border-sky-300 space-y-6 pt-2">
                      {filteredTimeline.map((item) => (
                        <div key={item.id} className="relative space-y-1">
                          <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-sky-600 ring-4 ring-white shadow-xs" />
                          
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                              {item.date}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                              {item.type}
                            </span>
                            <h4 className="font-bold text-xs text-slate-900">{item.title}</h4>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.summary}
                          </p>

                          <p className="text-[11px] text-slate-400">
                            Facility: <strong>{item.facility}</strong> &bull; Attending: <strong>{item.provider}</strong>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
                </>
              )}

            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 4: RECENT PATIENTS */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'recent-patients' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5 animate-in fade-in duration-200">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Recent Patient Directory</h2>
                <p className="text-xs text-slate-500">Patients accessed by authorized staff at {hospitalProfile.name}</p>
              </div>

              <div className="space-y-3">
                {INITIAL_PATIENT_USERS.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 hover:border-sky-300 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.avatar}
                        alt={p.name}
                        className="w-12 h-12 rounded-2xl object-cover border border-slate-300 shadow-xs"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm text-slate-900">{p.name}</h4>
                          <span className="font-mono text-xs font-bold bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                            {p.bloodGroup}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">
                          {p.age} Yrs &bull; {p.gender} &bull; ABHA: {p.abhaId || '91-8849-2011-4029'}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActivePatient(p);
                        setPatientSearchInput(p.abhaId || p.phone);
                        setActiveNavTab('verify-otp');
                        setOtpSent(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer shadow-xs flex items-center gap-1.5"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Request Consent OTP</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 5: LABORATORY DIRECTORY */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'lab-directory' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Hospital Laboratory Directory</h2>
                  <p className="text-xs text-slate-500">Diagnostic investigation reports across all patient encounters</p>
                </div>
                <span className="text-xs font-mono font-bold bg-sky-50 text-sky-700 px-3 py-1 rounded-xl border border-sky-200">
                  {labReports.length} Reports
                </span>
              </div>

              <div className="space-y-3">
                {labReports.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-slate-100/70 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                          {r.category}
                        </span>
                        <h4 className="font-extrabold text-xs text-slate-900">{r.title}</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Facility: {r.facility} &bull; {r.date}</p>
                    </div>

                    <button
                      onClick={() => setViewingLabReport(r)}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs cursor-pointer flex items-center gap-1 shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 6: PRESCRIPTIONS DIRECTORY */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'prescriptions-dir' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Prescriptions &amp; Drug Vault</h2>
                  <p className="text-xs text-slate-500">Electronic prescriptions and outpatient drug management</p>
                </div>
                <span className="text-xs font-mono font-bold bg-amber-50 text-amber-700 px-3 py-1 rounded-xl border border-amber-200">
                  {prescriptions.length} Records
                </span>
              </div>

              <div className="space-y-3">
                {prescriptions.map((rx) => (
                  <div
                    key={rx.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-slate-100/70 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                          {rx.status}
                        </span>
                        <h4 className="font-extrabold text-xs text-slate-900">{rx.diagnosis}</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">Doctor: {rx.doctorName} ({rx.specialty}) &bull; {rx.date}</p>
                    </div>

                    <button
                      onClick={() => setViewingPrescription(rx)}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1 shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-600" />
                      <span>View</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 7: CHRONOLOGICAL MEDICAL TIMELINE */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'timeline' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Chronological Medical Timeline</h2>
                  <p className="text-xs text-slate-500">Full audit trail of patient clinical encounters across the ecosystem</p>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-sky-300 space-y-6 pt-2">
                {timelineItems.map((item) => (
                  <div key={item.id} className="relative space-y-1">
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-sky-600 ring-4 ring-white shadow-xs" />
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {item.date}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.type}
                      </span>
                      <h4 className="font-bold text-xs text-slate-900">{item.title}</h4>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>

                    <p className="text-[11px] text-slate-400">
                      Facility: <strong>{item.facility}</strong> &bull; Attending: <strong>{item.provider}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 8: ADD NEW MEDICAL RECORD */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'add-record' && (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                  Authenticated Staff Entry &bull; {hospitalProfile.staffName}
                </span>
                <h2 className="text-base font-extrabold text-slate-900 mt-1">
                  Add New Medical Record for {activePatient.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Every entry is digitally signed with your credentials ({hospitalProfile.staffId}) and synced to the patient ABHA Health Locker.
                </p>
              </div>

              {/* Record Type Selector Buttons */}
              <div className="flex items-center gap-2 flex-wrap text-xs font-bold">
                {[
                  { id: 'diagnosis', label: '1. New Diagnosis', icon: Stethoscope },
                  { id: 'lab', label: '2. Laboratory Report', icon: FlaskConical },
                  { id: 'prescription', label: '3. Outpatient Prescription', icon: Pill },
                  { id: 'note', label: '4. Consultation Note', icon: FileText },
                  { id: 'discharge', label: '5. Discharge Summary', icon: CheckCircle2 }
                ].map(b => {
                  const Icon = b.icon;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setRecordFormType(b.id as any)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl cursor-pointer transition-all ${
                        recordFormType === b.id
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{b.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Sub-Form */}
              <form onSubmit={handleAddNewRecordSubmit} className="space-y-4 pt-2 border-t border-slate-200">
                
                {/* 1. New Diagnosis Form */}
                {recordFormType === 'diagnosis' && (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Clinical Diagnosis Title
                        </label>
                        <input
                          type="text"
                          value={newDiagName}
                          onChange={(e) => setNewDiagName(e.target.value)}
                          placeholder="e.g. Type-2 Diabetes Mellitus with Microalbuminuria"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          ICD-10 Code
                        </label>
                        <input
                          type="text"
                          value={newDiagIcd}
                          onChange={(e) => setNewDiagIcd(e.target.value)}
                          placeholder="e.g. ICD-10: E11.9"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Severity &amp; Acuity
                      </label>
                      <select
                        value={newDiagSeverity}
                        onChange={(e) => setNewDiagSeverity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-semibold"
                      >
                        <option value="Mild">Mild / Stable</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Severe / Critical">Severe / Critical</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Clinical Findings &amp; Examination Notes
                      </label>
                      <textarea
                        rows={3}
                        value={newDiagNotes}
                        onChange={(e) => setNewDiagNotes(e.target.value)}
                        placeholder="Document examination observations, symptom progression, and therapeutic plan..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                )}

                {/* 2. New Lab Report Form */}
                {recordFormType === 'lab' && (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Laboratory Test Category
                        </label>
                        <select
                          value={newLabCategory}
                          onChange={(e) => setNewLabCategory(e.target.value as any)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-semibold"
                        >
                          <option value="Hematology">Hematology (CBC, Blood smear)</option>
                          <option value="Metabolic & Glycemic">Metabolic &amp; Glycemic (Blood Sugar, HbA1c)</option>
                          <option value="Hepatic (LFT)">Hepatic (LFT Panel)</option>
                          <option value="Renal (KFT)">Renal (KFT &amp; Electrolytes)</option>
                          <option value="Cardiovascular">Cardiovascular (Lipid, Troponin)</option>
                          <option value="Endocrine">Endocrine (Thyroid, Hormones)</option>
                          <option value="Clinical Pathology">Clinical Pathology (Urine, Stool)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Report Title
                        </label>
                        <input
                          type="text"
                          value={newLabTitle}
                          onChange={(e) => setNewLabTitle(e.target.value)}
                          placeholder="e.g. Serum Creatinine & Glomerular Filtration Rate"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Parameter Name
                        </label>
                        <input
                          type="text"
                          value={newLabParamName}
                          onChange={(e) => setNewLabParamName(e.target.value)}
                          placeholder="Serum Creatinine"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Observed Value
                        </label>
                        <input
                          type="text"
                          value={newLabParamValue}
                          onChange={(e) => setNewLabParamValue(e.target.value)}
                          placeholder="0.9"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Unit
                        </label>
                        <input
                          type="text"
                          value={newLabParamUnit}
                          onChange={(e) => setNewLabParamUnit(e.target.value)}
                          placeholder="mg/dL"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                          Reference Range
                        </label>
                        <input
                          type="text"
                          value={newLabParamRange}
                          onChange={(e) => setNewLabParamRange(e.target.value)}
                          placeholder="0.7 - 1.3"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Pathologist Impression &amp; Remarks
                      </label>
                      <textarea
                        rows={2}
                        value={newLabImpression}
                        onChange={(e) => setNewLabImpression(e.target.value)}
                        placeholder="Clinical impression and correlation..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                )}

                {/* 3. New Prescription Form */}
                {recordFormType === 'prescription' && (
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Clinical Diagnosis for Prescription
                      </label>
                      <input
                        type="text"
                        value={newRxDiagnosis}
                        onChange={(e) => setNewRxDiagnosis(e.target.value)}
                        placeholder="e.g. Essential Hypertension Maintenance"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Medicine Name &amp; Formulation
                        </label>
                        <input
                          type="text"
                          value={newRxMedName}
                          onChange={(e) => setNewRxMedName(e.target.value)}
                          placeholder="e.g. Telmisartan 40mg"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Dosage Form
                        </label>
                        <input
                          type="text"
                          value={newRxDosage}
                          onChange={(e) => setNewRxDosage(e.target.value)}
                          placeholder="e.g. 1 Tablet"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Frequency
                        </label>
                        <select
                          value={newRxFrequency}
                          onChange={(e) => setNewRxFrequency(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                        >
                          <option value="Once daily (Morning)">Once daily (Morning)</option>
                          <option value="Twice daily (BD)">Twice daily (BD)</option>
                          <option value="Thrice daily (TDS)">Thrice daily (TDS)</option>
                          <option value="Once at bedtime (HS)">Once at bedtime (HS)</option>
                          <option value="As needed (SOS)">As needed (SOS)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={newRxDuration}
                          onChange={(e) => setNewRxDuration(e.target.value)}
                          placeholder="e.g. 30 Days"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Doctor's Dietary &amp; Lifestyle Advice
                      </label>
                      <textarea
                        rows={2}
                        value={newRxAdvice}
                        onChange={(e) => setNewRxAdvice(e.target.value)}
                        placeholder="e.g. Low sodium diet, monitor BP weekly..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                )}

                {/* 4. Consultation Note Form */}
                {recordFormType === 'note' && (
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Chief Complaint &amp; Subjective History
                      </label>
                      <input
                        type="text"
                        value={newNoteChiefComplaint}
                        onChange={(e) => setNewNoteChiefComplaint(e.target.value)}
                        placeholder="e.g. Low grade fever and persistent dry cough for 3 days"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Objective Clinical Examination &amp; Assessment
                      </label>
                      <textarea
                        rows={3}
                        value={newNoteClinicalSummary}
                        onChange={(e) => setNewNoteClinicalSummary(e.target.value)}
                        placeholder="Vitals: BP 120/80, HR 76. Chest clear. Pharynx mildly congested. No lymphadenopathy."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                )}

                {/* 5. Discharge Summary Form */}
                {recordFormType === 'discharge' && (
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Final Discharge Diagnosis
                      </label>
                      <input
                        type="text"
                        value={newDischargeDiag}
                        onChange={(e) => setNewDischargeDiag(e.target.value)}
                        placeholder="e.g. Acute Gastritis, Resolved"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Inpatient Hospital Course &amp; Treatment Summary
                      </label>
                      <textarea
                        rows={3}
                        value={newDischargeCourse}
                        onChange={(e) => setNewDischargeCourse(e.target.value)}
                        placeholder="Patient admitted with severe epigastric discomfort. IV PPI and hydration given. Endoscopy showed mild gastritis..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Discharge Instructions &amp; Follow-up
                      </label>
                      <textarea
                        rows={2}
                        value={newDischargeAdvice}
                        onChange={(e) => setNewDischargeAdvice(e.target.value)}
                        placeholder="Oral pantoprazole 40mg OD for 14 days. Review in Gastroenterology OPD after 2 weeks..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                )}

                {/* Submit Action */}
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Digitally Sign &amp; Commit Record to EHR</span>
                  </button>
                </div>

              </form>

            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 9: AUDIT & COMPLIANCE LOG */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'audit-log' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">ABDM Audit &amp; Data Access Trail</h2>
                  <p className="text-xs text-slate-500">Immutable ledger of patient record searches, OTP challenges, and clinical entries</p>
                </div>
                <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-xl">
                  {auditLogs.length} Events Logged
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-3">Timestamp</th>
                      <th className="p-3">Action</th>
                      <th className="p-3">Staff Member</th>
                      <th className="p-3">Patient Name &amp; ID</th>
                      <th className="p-3">Stated Purpose</th>
                      <th className="p-3">Terminal / IP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                        <td className="p-3 font-bold">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            log.action === 'OTP Verified' ? 'bg-emerald-100 text-emerald-800' :
                            log.action === 'OTP Requested' ? 'bg-amber-100 text-amber-800' :
                            log.action === 'Session Terminated' ? 'bg-rose-100 text-rose-800' :
                            'bg-slate-100 text-slate-800'
                          }`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="p-3 font-semibold text-slate-800">{log.staffName} ({log.staffId})</td>
                        <td className="p-3 text-slate-700">
                          <strong>{log.patientName}</strong> <br />
                          <span className="font-mono text-[10px] text-slate-400">{log.patientId}</span>
                        </td>
                        <td className="p-3 text-slate-600">{log.purpose}</td>
                        <td className="p-3 font-mono text-[10px] text-slate-400">{log.ipAddress}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------- */}
          {/* SECTION 10: HOSPITAL PROFILE & CERTS */}
          {/* -------------------------------------------------------- */}
          {activeNavTab === 'profile-certs' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Hospital Facility &amp; Clinical Credentials</h2>
                <p className="text-xs text-slate-500">Accreditations, authorized departments, and medical superintendent oversight</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Hospital Name</span>
                  <p className="font-bold text-sm text-slate-900">{hospitalProfile.name}</p>
                  <p className="font-mono text-slate-500">ID: {hospitalProfile.hospitalId}</p>
                  <p className="text-slate-600">{hospitalProfile.address}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Chief Medical Officer</span>
                  <p className="font-bold text-sm text-slate-900">{hospitalProfile.staffName}</p>
                  <p className="text-slate-600">{hospitalProfile.roleTitle}</p>
                  <p className="font-mono text-slate-500">Staff Reg: {hospitalProfile.staffId}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs space-y-2">
                <span className="font-bold text-emerald-900 uppercase text-[10px] tracking-wider block">
                  Active Clinical Accreditations &amp; ABDM Connectivity
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700">
                  <p>✓ <strong>NABH Digital Hospital:</strong> Level 3 Accredited</p>
                  <p>✓ <strong>ABDM M3 Milestone:</strong> FHIR R4 Compliant</p>
                  <p>✓ <strong>ISO 27001 / HIPAA:</strong> Certified Security</p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: SUPPORT & HELPDESK */}
          {activeNavTab === 'support' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs animate-in fade-in duration-200">
              <UserSupportCenter userRole="hospital" />
            </div>
          )}

        </main>
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: LAB REPORT INSPECTOR & PDF VIEWER */}
      {/* ======================================================== */}
      {viewingLabReport && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setViewingLabReport(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="pr-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {viewingLabReport.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{viewingLabReport.pdfFilename}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mt-1">{viewingLabReport.title}</h3>
                <p className="text-xs text-slate-500">{viewingLabReport.facility} &bull; {viewingLabReport.date}</p>
              </div>
              <button
                onClick={() => setViewingLabReport(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3">Test Investigation</th>
                    <th className="p-3">Observed Value</th>
                    <th className="p-3">Biological Reference</th>
                    <th className="p-3">Evaluation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {viewingLabReport.parameters.map((p, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900">{p.name}</td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        {p.value} <span className="text-[10px] text-slate-400">{p.unit}</span>
                      </td>
                      <td className="p-3 text-slate-500 font-mono">{p.range} {p.unit}</td>
                      <td className="p-3">
                        {p.status === 'high' ? (
                          <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[10px]">
                            ▲ High
                          </span>
                        ) : p.status === 'low' ? (
                          <span className="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 text-[10px]">
                            ▼ Low
                          </span>
                        ) : (
                          <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px]">
                            ✓ Normal
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-bold text-slate-700 text-[10px] uppercase block">Pathologist Impression</span>
                <p className="text-slate-800 italic leading-relaxed">&ldquo;{viewingLabReport.impression}&rdquo;</p>
                <p className="text-[10px] text-slate-400 pt-1 font-mono">Digitally signed by: {viewingLabReport.verifiedBy}</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Diagnostic Slip</span>
              </button>

              <button
                onClick={() => setViewingLabReport(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: PRESCRIPTION VIEWER */}
      {/* ======================================================== */}
      {viewingPrescription && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setViewingPrescription(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="pr-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                    Official e-Prescription
                  </span>
                  <span className="font-mono text-xs text-slate-500">{viewingPrescription.id}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mt-1">{viewingPrescription.diagnosis}</h3>
                <p className="text-xs text-slate-500">
                  {viewingPrescription.doctorName} ({viewingPrescription.specialty}) &bull; {viewingPrescription.hospital}
                </p>
              </div>
              <button
                onClick={() => setViewingPrescription(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex justify-between text-xs">
                <span>Patient: <strong>{activePatient.name}</strong> ({activePatient.age}Y / {activePatient.gender})</span>
                <span>Date: <strong>{viewingPrescription.date}</strong></span>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">
                  Prescribed Pharmacotherapy Regimen
                </span>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-white overflow-hidden">
                  {viewingPrescription.medications.map((m, idx) => (
                    <div key={idx} className="p-3.5 space-y-1">
                      <div className="flex items-center justify-between font-bold text-slate-900 text-xs">
                        <span>💊 {m.name}</span>
                        <span className="font-mono text-sky-700">{m.dosage}</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        {m.frequency} &bull; Route: {m.route} &bull; Duration: {m.duration}
                      </p>
                      <p className="text-[11px] text-slate-500 italic">
                        Instructions: {m.instructions}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs">
                <span className="font-bold text-sky-900 block text-[10px] uppercase">General Advice</span>
                <p className="text-slate-800 mt-0.5">{viewingPrescription.advice}</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Prescription Slip</span>
              </button>

              <button
                onClick={() => setViewingPrescription(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: IMAGING SCAN DOSSIER VIEWER */}
      {/* ======================================================== */}
      {viewingImagingDoc && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setViewingImagingDoc(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div className="pr-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                    {viewingImagingDoc.modality} Scan Report
                  </span>
                  <span className="font-mono text-xs text-slate-500">{viewingImagingDoc.id}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mt-1">{viewingImagingDoc.title}</h3>
                <p className="text-xs text-slate-500">{viewingImagingDoc.facility} &bull; {viewingImagingDoc.radiologist}</p>
              </div>
              <button
                onClick={() => setViewingImagingDoc(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                title="Close (Esc)"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs overscroll-contain">
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
                <span className="text-[10px] font-bold uppercase text-purple-400 tracking-wider">Simulated Scan Canvas</span>
                <div className="h-32 bg-slate-950 rounded-xl flex items-center justify-center border border-slate-800 text-slate-500 text-xs font-mono">
                  [ High Resolution DICOM Scan Slice Image Preview &bull; 512x512 Window ]
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-bold text-slate-700 text-[10px] uppercase block">Detailed Radiologist Findings</span>
                <p className="text-slate-800 leading-relaxed">{viewingImagingDoc.findings}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-1">
                <span className="font-bold text-purple-900 text-[10px] uppercase block">Radiological Impression</span>
                <p className="text-slate-900 font-semibold leading-relaxed">&ldquo;{viewingImagingDoc.impression}&rdquo;</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Radiology Report</span>
              </button>

              <button
                onClick={() => setViewingImagingDoc(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: MEDICAL RECORD DETAIL */}
      {/* ======================================================== */}
      {viewingRecordDetail && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in"
          onClick={() => setViewingRecordDetail(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-5 pb-3 border-b border-slate-200 flex-shrink-0 bg-white">
              <div>
                <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                  {viewingRecordDetail.type}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-1">{viewingRecordDetail.diagnosis}</h3>
                <p className="text-xs text-slate-500">{viewingRecordDetail.hospitalName} &bull; {viewingRecordDetail.date}</p>
              </div>
              <button
                onClick={() => setViewingRecordDetail(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 text-xs overscroll-contain">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">ICD-10 Codification</span>
                <p className="font-mono font-bold text-slate-900">{viewingRecordDetail.icdCode}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Clinical Summary</span>
                <p className="text-slate-800 leading-relaxed">{viewingRecordDetail.summary}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Treatment Administered</span>
                <p className="text-slate-800 leading-relaxed">{viewingRecordDetail.treatmentGiven}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 space-y-1">
                <span className="text-[10px] font-bold text-sky-800 uppercase block">Discharge &amp; Follow-up Advice</span>
                <p className="text-slate-900 font-medium leading-relaxed">{viewingRecordDetail.dischargeAdvice}</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end flex-shrink-0">
              <button
                onClick={() => setViewingRecordDetail(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
